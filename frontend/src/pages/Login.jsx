import React, { useState, useEffect, useContext } from "react";
import Logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import google from "../assets/google.png";
import { IoEyeOutline, IoEye } from "react-icons/io5";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { signInWithGoogle, getGoogleAuthErrorMessage } from "../../utils/Firebase";
import { userDataContext } from "../context/UserContext";
import Loading from "../component/Loading";
import { toast } from "react-hot-toast";

function Login() {
  const [show, setShow] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [mode, setMode] = useState("login"); // 'login' | 'otp-request' | 'otp' | 'forgot' | 'reset'
  const [timer, setTimer] = useState(0);
  const [loading, setLoading] = useState(false);

  const { serverUrl } = useContext(authDataContext);
  const { getCurrentUser } = useContext(userDataContext);
  const navigate = useNavigate();

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        serverUrl + "/api/auth/login",
        { email: email.trim(), password },
        { withCredentials: true }
      );
      if (response.data && response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      const currentUser = await getCurrentUser();
      setLoading(false);
      if (!currentUser) {
        toast.error("Login succeeded, but could not verify session. Please try again.");
        return;
      }
      navigate("/");
      toast.success("User Login Successful");
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error(error.response?.data?.message || error.message || "User Login Failed");
    }
  };

  const handleLoginWithOtpRequest = async (e) => {
    setLoading(true);
    e.preventDefault();
    try {
      let result = await axios.post(
        serverUrl + "/api/auth/login-with-otp",
        { email },
        { withCredentials: true }
      );
      setLoading(false);
      if (result.data?.otpSent) {
        setMode("otp");
        setTimer(30);
        toast.success("OTP sent to your email");
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error(error.response?.data?.message || "Login OTP Request Failed");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(
        serverUrl + "/api/auth/verify-otp",
        { email: email.trim(), otp: otp.trim() },
        { withCredentials: true }
      );
      if (response.data && response.data.token) {
        localStorage.setItem("token", response.data.token);
      }
      const currentUser = await getCurrentUser();
      setLoading(false);
      if (!currentUser) {
        toast.error("Verification succeeded, but could not load user session.");
        return;
      }
      navigate("/");
      toast.success("User Login Successful");
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error(error.response?.data?.message || "OTP Verification Failed");
    }
  };

  const handleResendOtp = async () => {
    try {
      setTimer(30);
      await axios.post(serverUrl + "/api/auth/resend-otp", { email });
      toast.success("OTP Resent successfully");
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Resend OTP Failed");
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(serverUrl + "/api/auth/forgot-password", { email });
      setLoading(false);
      setMode("reset");
      setTimer(30);
      toast.success("Reset OTP sent to your email");
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error(error.response?.data?.message || "Password Reset Request Failed");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(serverUrl + "/api/auth/reset-password", {
        email,
        otp,
        newPassword,
      });
      setLoading(false);
      setMode("login");
      setOtp("");
      setNewPassword("");
      toast.success("Password reset successfully. You can now login.");
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error(error.response?.data?.message || "Password Reset Failed");
    }
  };

  const googlelogin = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const { name, email: emailVal } = await signInWithGoogle();

      const result = await axios.post(
        serverUrl + "/api/auth/googlelogin",
        { name, email: emailVal },
        { withCredentials: true }
      );

      if (result.data && result.data.token) {
        localStorage.setItem("token", result.data.token);
      }

      const currentUser = await getCurrentUser();
      setLoading(false);
      if (!currentUser) {
        toast.error("Google login succeeded, but could not verify session. Please try again.");
        return;
      }
      toast.success("Google Login Successful");
      navigate("/");
    } catch (error) {
      setLoading(false);
      console.log("Google Login error:", error.response?.data || error.code || error.message);
      toast.error(getGoogleAuthErrorMessage(error));
    }
  };

  return (
    <div className="w-[100vw] h-[100vh] bg-[#f7f8fa] text-gray-800 flex flex-col items-center justify-start pt-6">
      <div
        className="w-[100%] h-[60px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img className="w-[32px] h-[32px]" src={Logo} alt="Logo" />
        <h1 className="text-[22px] font-sans font-extrabold text-[#1c2a30]">OneCart</h1>
      </div>

      <div className="w-[100%] h-[80px] flex items-center justify-center flex-col gap-[5px] mt-4">
        <span className="text-[24px] font-extrabold text-gray-900">
          {mode === "forgot" || mode === "reset" ? "Reset Password" : "Login to OneCart"}
        </span>
        <span className="text-[14px] text-gray-500 font-medium">
          {mode === "login" && "Welcome to OneCart, Place your order"}
          {mode === "otp-request" && "Enter your email to receive a Login OTP"}
          {mode === "otp" && "Enter the verification code sent to your email"}
          {mode === "forgot" && "Enter your email to receive a password reset OTP"}
          {mode === "reset" && "Enter the reset code and choose a new password"}
        </span>
      </div>

      <div className="max-w-[480px] w-[90%] bg-white border border-gray-200 shadow-md rounded-2xl flex items-center justify-center py-8 mt-2">
        {mode === "login" && (
          <form
            onSubmit={handleLogin}
            className="w-[90%] flex flex-col items-center justify-start gap-[20px]"
          >
            <button
              type="button"
              className="w-[100%] h-[50px] bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl flex items-center justify-center gap-[10px] py-[10px] cursor-pointer font-bold transition shadow-sm"
              onClick={googlelogin}
            >
              <img src={google} alt="" className="w-[18px]" /> Login account with Google
            </button>
            <div className="w-[100%] flex items-center justify-center gap-[10px] text-[13px] text-gray-400 font-bold">
              <div className="w-[40%] h-[1px] bg-gray-200"></div> OR{" "}
              <div className="w-[40%] h-[1px] bg-gray-200"></div>
            </div>
            <div className="w-[100%] flex flex-col items-center justify-center gap-[15px] relative">
              <input
                type="email"
                className="w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-400 px-[20px] font-semibold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm"
                placeholder="Email"
                required
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <div className="w-[100%] relative">
                <input
                  type={show ? "text" : "password"}
                  className="w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-400 px-[20px] font-semibold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm"
                  placeholder="Password"
                  required
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                />
                {!show && (
                  <IoEyeOutline
                    className="w-[18px] h-[18px] text-gray-400 cursor-pointer absolute right-[5%] top-[16px]"
                    onClick={() => setShow((prev) => !prev)}
                  />
                )}
                {show && (
                  <IoEye
                    className="w-[18px] h-[18px] text-gray-400 cursor-pointer absolute right-[5%] top-[16px]"
                    onClick={() => setShow((prev) => !prev)}
                  />
                )}
              </div>
              <div className="w-[100%] flex justify-between px-[5px] text-[13px]">
                <span
                  onClick={() => setMode("otp-request")}
                  className="text-[#0f62fe] font-bold cursor-pointer hover:underline"
                >
                  Login with OTP
                </span>
                <span
                  onClick={() => setMode("forgot")}
                  className="text-[#0f62fe] font-bold cursor-pointer hover:underline"
                >
                  Forgot Password?
                </span>
              </div>
              <button className="w-[100%] h-[50px] bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl flex items-center justify-center mt-[10px] text-[16px] font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all">
                {loading ? <Loading /> : "Login"}
              </button>
              <p className="flex gap-[8px] text-[14px] text-gray-600 mt-2">
                Don't have an account?{" "}
                <span
                  className="text-[#0f62fe] font-bold cursor-pointer hover:underline"
                  onClick={() => navigate("/signup")}
                >
                  Create One
                </span>
              </p>
            </div>
          </form>
        )}

        {mode === "otp-request" && (
          <form
            onSubmit={handleLoginWithOtpRequest}
            className="w-[90%] flex flex-col items-center justify-center gap-[20px]"
          >
            <div className="w-[100%] flex flex-col items-center justify-center gap-[20px] relative">
              <h2 className="text-[18px] font-bold text-gray-800">Login with OTP</h2>
              <p className="text-[13px] text-gray-500 text-center leading-relaxed">
                Enter your registered email to receive a secure login OTP.
              </p>
              <input
                type="email"
                className="w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-400 px-[20px] font-semibold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm"
                placeholder="Email"
                required
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <button className="w-[100%] h-[50px] bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl flex items-center justify-center mt-[5px] text-[16px] font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all">
                {loading ? <Loading /> : "Send Login OTP"}
              </button>
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-[13px] text-[#0f62fe] font-bold hover:underline cursor-pointer mt-1"
              >
                Login with Password instead
              </button>
            </div>
          </form>
        )}

        {mode === "otp" && (
          <form
            onSubmit={handleVerifyOtp}
            className="w-[90%] flex flex-col items-center justify-center gap-[20px]"
          >
            <div className="w-[100%] flex flex-col items-center justify-center gap-[20px] relative">
              <h2 className="text-[18px] font-bold text-gray-800">Verify OTP</h2>
              <p className="text-[13px] text-gray-500 text-center leading-relaxed">
                We've sent a 6-digit verification code to <br />
                <b className="text-gray-700">{email}</b>
              </p>
              <input
                type="text"
                maxLength={6}
                className="w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-center tracking-[10px] text-[20px] font-bold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm"
                placeholder="000000"
                required
                onChange={(e) => setOtp(e.target.value)}
                value={otp}
              />
              <button className="w-[100%] h-[50px] bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl flex items-center justify-center mt-[5px] text-[16px] font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all">
                {loading ? <Loading /> : "Verify & Login"}
              </button>

              <div className="flex items-center justify-between w-[100%] mt-2 px-[5px]">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="text-[13px] text-gray-400 hover:text-gray-600 cursor-pointer font-semibold"
                >
                  &larr; Back to login
                </button>
                {timer > 0 ? (
                  <span className="text-[13px] text-gray-400 font-semibold">Resend in {timer}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-[13px] text-[#0f62fe] hover:text-[#004ee6] font-bold cursor-pointer"
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            </div>
          </form>
        )}

        {mode === "forgot" && (
          <form
            onSubmit={handleForgotPassword}
            className="w-[90%] flex flex-col items-center justify-center gap-[20px]"
          >
            <div className="w-[100%] flex flex-col items-center justify-center gap-[20px] relative">
              <h2 className="text-[18px] font-bold text-gray-800">Forgot Password</h2>
              <p className="text-[13px] text-gray-500 text-center leading-relaxed">
                Enter your registered email to request a reset code.
              </p>
              <input
                type="email"
                className="w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-400 px-[20px] font-semibold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm"
                placeholder="Email"
                required
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <button className="w-[100%] h-[50px] bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl flex items-center justify-center mt-[5px] text-[16px] font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all">
                {loading ? <Loading /> : "Send Reset Code"}
              </button>
              <button
                type="button"
                onClick={() => setMode("login")}
                className="text-[13px] text-gray-400 hover:text-gray-650 cursor-pointer font-semibold mt-1"
              >
                &larr; Back to Login
              </button>
            </div>
          </form>
        )}

        {mode === "reset" && (
          <form
            onSubmit={handleResetPassword}
            className="w-[90%] flex flex-col items-center justify-center gap-[20px]"
          >
            <div className="w-[100%] flex flex-col items-center justify-center gap-[15px] relative">
              <h2 className="text-[18px] font-bold text-gray-800">Enter New Password</h2>
              <p className="text-[13px] text-gray-500 text-center leading-relaxed">
                Enter the code sent to <b className="text-gray-700">{email}</b> and set your new password.
              </p>
              <input
                type="text"
                maxLength={6}
                className="w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-center tracking-[10px] text-[20px] font-bold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm"
                placeholder="000000"
                required
                onChange={(e) => setOtp(e.target.value)}
                value={otp}
              />
              <div className="w-[100%] relative">
                <input
                  type={showNew ? "text" : "password"}
                  className="w-[100%] h-[50px] border border-gray-300 rounded-xl bg-white text-gray-800 placeholder-gray-400 px-[20px] font-semibold focus:border-[#0f62fe] focus:outline-none focus:ring-1 focus:ring-[#0f62fe] shadow-sm"
                  placeholder="New Password"
                  required
                  onChange={(e) => setNewPassword(e.target.value)}
                  value={newPassword}
                />
                {!showNew && (
                  <IoEyeOutline
                    className="w-[18px] h-[18px] text-gray-400 cursor-pointer absolute right-[5%] top-[16px]"
                    onClick={() => setShowNew((prev) => !prev)}
                  />
                )}
                {showNew && (
                  <IoEye
                    className="w-[18px] h-[18px] text-gray-400 cursor-pointer absolute right-[5%] top-[16px]"
                    onClick={() => setShowNew((prev) => !prev)}
                  />
                )}
              </div>
              <button className="w-[100%] h-[50px] bg-[#0f62fe] hover:bg-[#004ee6] text-white rounded-xl flex items-center justify-center mt-[5px] text-[16px] font-bold shadow-md shadow-blue-500/10 cursor-pointer active:scale-95 transition-all">
                {loading ? <Loading /> : "Update Password"}
              </button>
              <div className="flex items-center justify-between w-[100%] mt-2 px-[5px]">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="text-[13px] text-gray-400 hover:text-gray-650 cursor-pointer font-semibold"
                >
                  &larr; Back to Login
                </button>
                {timer > 0 ? (
                  <span className="text-[13px] text-gray-400 font-semibold">Resend in {timer}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[13px] text-[#0f62fe] hover:text-[#004ee6] font-bold cursor-pointer"
                  >
                    Resend Code
                  </button>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
