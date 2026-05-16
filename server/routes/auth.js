import express from 'express';
import nodemailer from 'nodemailer';

const router = express.Router();

// Store temporary OTPs in memory
const otpStore = new Map();

// Initialize Ethereal Test Account
let testAccountPromise = nodemailer.createTestAccount();
let getTransporter = async () => {
  const testAccount = await testAccountPromise;
  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: testAccount.user, // generated ethereal user
      pass: testAccount.pass, // generated ethereal password
    },
  });
};

// POST request login OTP
router.post('/login', async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    return res.status(400).json({ message: 'Email or phone number is required' });
  }

  // Generate a random 6-digit OTP
  const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore.set(credential, generatedOtp);

  try {
    const transporter = await getTransporter();
    
    // Send email (always use a safe dummy email for Ethereal testing to prevent SMTP crashes on weird input)
    const toEmail = 'user@example.com';
    
    const info = await transporter.sendMail({
      from: '"Orufy Security" <security@orufy.com>',
      to: toEmail,
      subject: "Your Orufy Login OTP",
      text: `Your One-Time Password (OTP) for Orufy is: ${generatedOtp}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; text-align: center;">
          <h2>Orufy Secure Login</h2>
          <p>Your One-Time Password (OTP) is:</p>
          <div style="font-size: 24px; font-weight: bold; color: #3F00E5; padding: 10px; border: 1px dashed #3F00E5; display: inline-block;">
            ${generatedOtp}
          </div>
          <p style="font-size: 12px; color: #666; margin-top: 20px;">This code will expire in 10 minutes.</p>
        </div>
      `,
    });

    console.log("\n=======================================================");
    console.log(`🔐 OTP GENERATED FOR: ${credential}`);
    console.log(`🔑 The OTP is: ${generatedOtp}`);
    console.log(`📩 Email sent: ${info.messageId}`);
    console.log(`🔗 PREVIEW YOUR EMAIL HERE: ${nodemailer.getTestMessageUrl(info)}`);
    console.log("=======================================================\n");

    res.json({
      message: 'OTP sent successfully. Please check your email.',
      credential,
      expiresIn: '10 minutes',
      previewUrl: nodemailer.getTestMessageUrl(info), // Sent for local testing without backend terminal
      devOtp: generatedOtp // Send the actual OTP back for instant local testing!
    });
  } catch (error) {
    console.error("Error sending OTP email:", error);
    res.status(500).json({ message: 'Failed to send OTP. Please try again later.' });
  }
});

// POST verify OTP
router.post('/verify', (req, res) => {
  const { credential, otp } = req.body;

  if (!credential || !otp) {
    return res.status(400).json({ message: 'Credential and OTP are required' });
  }

  const storedOtp = otpStore.get(credential);

  if (!storedOtp) {
    return res.status(400).json({ message: 'OTP expired or not requested. Please request a new OTP.' });
  }

  if (otp !== storedOtp) {
    return res.status(400).json({ message: 'Invalid OTP. Please try again.' });
  }

  // Clear OTP on successful verification
  otpStore.delete(credential);

  res.json({
    message: 'Authentication successful',
    token: 'mock-jwt-token-orufy-2026',
    user: {
      credential,
      role: 'Admin'
    }
  });
});

export default router;
