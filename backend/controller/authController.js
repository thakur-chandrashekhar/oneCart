import User from "../model/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import { genToken, genToken1 } from "../config/token.js";
import { sendOtpEmail, sendWelcomeEmail } from "../config/nodemailer.js";

// 🔥 COMMON COOKIE OPTIONS
const getCookieOptions = (req) => {
  const isHttps = req.secure || req.get("x-forwarded-proto") === "https";
  return {
    httpOnly: true,
    secure: isHttps,
    sameSite: isHttps ? "none" : "lax",
    path: "/",
  };
};

const sendToken = (req, res, token) => {
  res.cookie("token", token, {
    ...getCookieOptions(req),
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const normalizeEmail = (email) => (typeof email === "string" ? email.trim().toLowerCase() : "");

// ================= REGISTER =================
export const registration = async (req, res) => {
  try {
    let { name, email, password } = req.body;
    email = normalizeEmail(email);

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, Email and Password are required" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Enter valid Email" });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "Enter Strong Password (min 8 characters)" });
    }

    const existUser = await User.findOne({ email });
    if (existUser && existUser.isVerified === true) {
      return res.status(400).json({ message: "User already exist" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    let user;
    if (existUser) {
      // Update existing unverified user
      existUser.name = name;
      existUser.password = hashPassword;
      existUser.otp = otp;
      existUser.otpExpiresAt = otpExpiresAt;
      user = await existUser.save();
    } else {
      // Create new unverified user
      user = await User.create({
        name,
        email,
        password: hashPassword,
        otp,
        otpExpiresAt,
        isVerified: false,
      });
    }

    // Send verification OTP Email
    await sendOtpEmail(email, otp);

    return res.status(200).json({ success: true, otpSent: true, message: "Verification OTP sent to your email" });

  } catch (error) {
    console.log("registration error", error);
    return res.status(500).json({ message: "registration error" });
  }
};

// ================= LOGIN =================
export const login = async (req, res) => {
  try {
    let { email, password } = req.body;
    email = normalizeEmail(email);

    if (!email || !password) {
      return res.status(400).json({ message: "Email and Password are required" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid Email" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.password) {
      return res.status(400).json({ message: "This account uses Google Sign-In. Please login with Google or use Forgot Password to set a password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    // Set user as verified (if they successfully log in via credentials)
    if (!user.isVerified) {
      user.isVerified = true;
      await user.save();
    }

    const token = await genToken(user._id);
    sendToken(req, res, token);

    user.password = undefined;
    return res.status(200).json({ user, token });

  } catch (error) {
    console.log("login error", error);
    return res.status(500).json({ message: "Login error" });
  }
};

// ================= LOGIN WITH OTP (PASSWORDLESS) =================
export const loginWithOtp = async (req, res) => {
  try {
    let { email } = req.body;
    email = normalizeEmail(email);

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid Email" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Email is not registered. Please sign up first." });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    await user.save();

    // Send OTP Email
    await sendOtpEmail(email, otp);

    return res.status(200).json({ success: true, otpSent: true, message: "OTP sent to your email" });

  } catch (error) {
    console.log("loginWithOtp error", error);
    return res.status(500).json({ message: "Login OTP error" });
  }
};

// ================= VERIFY OTP =================
export const verifyOtp = async (req, res) => {
  try {
    let { email, otp } = req.body;
    email = normalizeEmail(email);

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.otp || !user.otpExpiresAt) {
      return res.status(400).json({ message: "No active OTP found" });
    }

    if (new Date() > user.otpExpiresAt) {
      return res.status(400).json({ message: "OTP has expired" });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    const isNewRegistration = !user.isVerified;

    // Clear OTP fields
    user.otp = null;
    user.otpExpiresAt = null;
    user.isVerified = true;
    await user.save();

    // Log the user in
    const token = await genToken(user._id);
    sendToken(req, res, token);

    if (isNewRegistration) {
      sendWelcomeEmail(user.email, user.name).catch((err) =>
        console.error("Background welcome email failed:", err)
      );
    }

    user.password = undefined;
    return res.status(200).json({ user, token });

  } catch (error) {
    console.log("verifyOtp error", error);
    return res.status(500).json({ message: "Verification error" });
  }
};

// ================= RESEND OTP =================
export const resendOtp = async (req, res) => {
  try {
    let { email } = req.body;
    email = normalizeEmail(email);

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate new 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    await user.save();

    await sendOtpEmail(email, otp);

    return res.status(200).json({ success: true, message: "OTP resent successfully" });

  } catch (error) {
    console.log("resendOtp error", error);
    return res.status(500).json({ message: "Resend OTP error" });
  }
};

// ================= LOGOUT =================
export const logOut = async (req, res) => {
  try {
    res.clearCookie("token", getCookieOptions(req));

    return res.status(200).json({ message: "Logout successful" });

  } catch (error) {
    console.log("logout error", error);
    return res.status(500).json({ message: "Logout error" });
  }
};

// ================= GOOGLE LOGIN =================
export const googleLogin = async (req, res) => {
  try {
    let { name, email } = req.body;
    email = normalizeEmail(email);

    if (!email || !validator.isEmail(email)) {
      return res.status(400).json({ message: "Valid Email required" });
    }

    const safeName = (typeof name === "string" && name.trim()) || email.split("@")[0];

    let user = await User.findOne({ email });
    let isNewUser = false;

    if (!user) {
      user = await User.create({ name: safeName, email, isVerified: true });
      isNewUser = true;
    } else if (!user.isVerified) {
      user.isVerified = true;
      await user.save();
    }

    const token = await genToken(user._id);
    sendToken(req, res, token);

    if (isNewUser) {
      sendWelcomeEmail(email, safeName).catch((err) =>
        console.error("Background welcome email failed:", err)
      );
    }

    user.password = undefined;
    return res.status(200).json({ user, token });

  } catch (error) {
    console.log("googleLogin error:", error);
    return res.status(500).json({ message: "Google login failed" });
  }
};

// ================= ADMIN LOGIN =================
export const adminLogin = async (req, res) => {
  try {
    let { email, password } = req.body;
    email = normalizeEmail(email);

    if (
      process.env.ADMIN_EMAIL &&
      email === normalizeEmail(process.env.ADMIN_EMAIL) &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = await genToken1(email);
      sendToken(req, res, token);

      return res.status(200).json(token);
    }

        return res.status(400).json({ message: "Invalid credentials" });

  } catch (error) {
    console.log("AdminLogin error", error);
    return res.status(500).json({ message: "Admin login error" });
  }
};

// ================= FORGOT PASSWORD =================
export const forgotPassword = async (req, res) => {
  try {
    let { email } = req.body;
    email = normalizeEmail(email);

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    await user.save();

    // Send Reset OTP Email
    await sendOtpEmail(email, otp);

    return res.status(200).json({ success: true, message: "Reset OTP sent to email" });
  } catch (error) {
    console.log("forgotPassword error", error);
    return res.status(500).json({ message: "Forgot password error" });
  }
};

// ================= RESET PASSWORD =================
export const resetPassword = async (req, res) => {
  try {
    let { email, otp, newPassword } = req.body;
    email = normalizeEmail(email);

    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters long" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.otp || !user.otpExpiresAt) {
      return res.status(400).json({ message: "No active reset request found" });
    }

    if (new Date() > user.otpExpiresAt) {
      return res.status(400).json({ message: "OTP has expired" });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Hash new password and clear OTP
    const hashPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashPassword;
    user.otp = null;
    user.otpExpiresAt = null;
    user.isVerified = true;
    await user.save();

    return res.status(200).json({ success: true, message: "Password reset successfully" });
  } catch (error) {
    console.log("resetPassword error", error);
    return res.status(500).json({ message: "Reset password error" });
  }
};
