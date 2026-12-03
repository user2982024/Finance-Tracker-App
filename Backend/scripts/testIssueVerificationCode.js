import mongoose from "mongoose";
import config from "../configs/config.js";
import User from "../models/user.model.js";
import {
  issueEmailVerificationCodeService,
} from "../services/email-verification.service.js";
import sendVerificationEmailService from "../services/verification-email.service.js";

try {
  await mongoose.connect(config.mongoUri);

  const user = await User.findOne({
    email: "sheikhabrar217@gmail.com",
    status: "active",
    isEmailVerified: false,
  });

  if (!user) {
    throw new Error("Unverified test user not found.");
  }

  const { verificationCode } =
    await issueEmailVerificationCodeService(user._id);

  await sendVerificationEmailService({
    to: user.email,
    fullName: user.fullName,
    verificationCode,
  });

  console.log("Fresh verification email sent successfully!");
} catch (error) {
  console.error("Test failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}