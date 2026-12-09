import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const SMTP_TIMEOUT_MS = 5000;

const getTransporter = async () => {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_PORT === "465",
      connectionTimeout: SMTP_TIMEOUT_MS,
      greetingTimeout: SMTP_TIMEOUT_MS,
      socketTimeout: SMTP_TIMEOUT_MS,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    // Generate test SMTP service account from ethereal.email with a timeout
    console.warn("SMTP credentials not configured. Generating a temporary Ethereal test account...");
    const testAccount = await Promise.race([
      nodemailer.createTestAccount(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Ethereal test account creation timed out")), SMTP_TIMEOUT_MS)
      ),
    ]);
    return nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      connectionTimeout: SMTP_TIMEOUT_MS,
      greetingTimeout: SMTP_TIMEOUT_MS,
      socketTimeout: SMTP_TIMEOUT_MS,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  }
};

export const sendOtpEmail = async (toEmail, otp) => {
  try {
    const transporter = await getTransporter();
    const info = await transporter.sendMail({
      from: '"OneCart Security" <no-reply@onecart.com>',
      to: toEmail,
      subject: "Your OneCart Verification Code",
      text: `Your 6-digit OTP code is: ${otp}. It will expire in 5 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2>Welcome to OneCart</h2>
          <p>Please use the following 6-digit One-Time Password (OTP) to log in to your account. This code is valid for 5 minutes.</p>
          <div style="font-size: 32px; font-weight: bold; background: #f0f0f0; padding: 15px; text-align: center; border-radius: 8px; margin: 20px 0; letter-spacing: 5px; color: #6060f5;">
            ${otp}
          </div>
          <p>If you did not request this login, please ignore this email.</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin-top: 30px;" />
          <p style="font-size: 12px; color: #999;">OneCart Inc. | Secure Login Verification</p>
        </div>
      `,
    });

    console.log(`[DEVELOPMENT OTP ALERT] OTP for ${toEmail} is: ${otp}`);
    if (!process.env.SMTP_USER) {
      console.log(`[ETHEREAL MAIL] Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    }
    console.log(`OTP Email sent to ${toEmail} successfully.`);
    return true;
  } catch (error) {
    console.error("Error sending OTP email:", error);
    return false;
  }
};

export const sendWelcomeEmail = async (toEmail, userName) => {
  try {
    const transporter = await getTransporter();
    const info = await transporter.sendMail({
      from: '"OneCart" <welcome@onecart.com>',
      to: toEmail,
      subject: "Welcome to OneCart - Registration Successful!",
      text: `Hello ${userName},\n\nWelcome to OneCart! Your registration was successful. You can now shop the best trending sneakers and street wear styles.\n\nHappy Shopping,\nThe OneCart Team`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 12px; background-color: #fcfcf9;">
          <h2 style="color: #0f62fe; text-align: center;">Welcome to OneCart!</h2>
          <p>Hello <strong>${userName}</strong>,</p>
          <p>Your registration is successful! We are absolutely thrilled to welcome you to our community.</p>
          <p>At OneCart, we bring you premium fashion, trending sneakers, and streetwear essentials in one smart, seamless, and customer-first platform.</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="http://localhost:5173" style="background-color: #0f62fe; color: white; padding: 12px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block;">Start Shopping</a>
          </div>
          <p>If you have any questions, our support team is always here to help you at <a href="mailto:support@onecart.com" style="color: #0f62fe;">support@onecart.com</a>.</p>
          <p>Happy Shopping!</p>
          <p>Best regards,<br/><strong>The OneCart Team</strong></p>
          <hr style="border: 0; border-top: 1px solid #eee; margin-top: 30px;" />
          <p style="font-size: 11px; color: #999; text-align: center;">OneCart Inc. | Secure Sign Up Verification</p>
        </div>
      `,
    });

    console.log(`[DEVELOPMENT WELCOME ALERT] Welcome email successfully sent to ${toEmail}`);
    if (!process.env.SMTP_USER) {
      console.log(`[ETHEREAL MAIL] Welcome Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    }
    return true;
  } catch (error) {
    console.error("Error sending welcome email:", error);
    return false;
  }
};
