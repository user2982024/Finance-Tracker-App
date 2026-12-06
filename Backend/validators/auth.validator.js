import { z } from "zod";

export const registerUserSchema = z
  .object({
    // 1. Full Name
    fullName: z
      .string({
        error: "Full name is required",
      })
      .trim()
      .min(2, "Full name must contain at least 2 characters")
      .max(80, "Full name cannot exceed 80 characters"),

    // 2. Email Address
    email: z
      .string({
        error: "Email address is required",
      })
      .trim()
      .email("Please provide a valid email address")
      .max(254, "Email address cannot exceed 254 characters")
      .transform((email) => email.toLowerCase()),

    // 3. Password
    password: z
      .string({
        error: "Password is required",
      })
      .min(12, "Password must contain at least 12 characters")
      .max(128, "Password cannot exceed 128 characters"),
  })
  .strict();


export const loginUserSchema = z
  .object({
    // 1. Email Address
    email: z
      .string({
        error: "Email address is required",
      })
      .trim()
      .email("Please provide a valid email address")
      .max(254, "Email address cannot exceed 254 characters")
      .transform((email) => email.toLowerCase()),

    // 2. Password
    password: z
      .string({
        error: "Password is required",
      })
      .min(1, "Password is required")
      .max(128, "Password cannot exceed 128 characters"),
  })
  .strict();


export const verifyEmailSchema = z
  .object({
    // 1. Email Verification Code
    verificationCode: z
      .string({
        error: "Verification code is required",
      })
      .regex(
        /^\d{8}$/,
        "Verification code must contain exactly 8 digits"
      ),
  })
  .strict();

export const forgotPasswordSchema = z
  .object({
    // 1. Email Address
    email: z
      .string({
        error: "Email address is required",
      })
      .trim()
      .email("Please provide a valid email address")
      .max(254, "Email address cannot exceed 254 characters")
      .transform((email) => email.toLowerCase()),
  })
  .strict();

export const resetPasswordSchema = z
  .object({
    // 1. Password Reset Token
    token: z
      .string({
        error: "Password reset token is required",
      })
      .regex(
        /^[a-f0-9]{64}$/i,
        "Invalid password reset token"
      ),

    // 2. New Password
    newPassword: z
      .string({
        error: "New password is required",
      })
      .min(12, "Password must contain at least 12 characters")
      .max(128, "Password cannot exceed 128 characters"),
  })
  .strict();