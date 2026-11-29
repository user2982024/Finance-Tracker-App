import crypto from "node:crypto";

const VERIFICATION_CODE_EXPIRY = 10 * 60 * 1000;

export const generateVerificationCode = () => {
    const code = crypto.randomInt(10000000, 100000000);
    return code.toString();
}

export const hashVerificationCode = (code, secret) => {
  return crypto
    .createHmac("sha256", secret)
    .update(code)
    .digest("hex");
};

export const compareVerificationCode = (
  submittedCode,
  storedCodeHash,
  secret
) => {
  if (
    typeof submittedCode !== "string" ||
    !/^\d{8}$/.test(submittedCode)
  ) {
    return false;
  }

  if (
    typeof storedCodeHash !== "string" ||
    !/^[a-f0-9]{64}$/i.test(storedCodeHash)
  ) {
    return false;
  }

  if (typeof secret !== "string" || secret.length === 0) {
    throw new Error("Verification secret is invalid.");
  }

  const submittedCodeHash = hashVerificationCode(
    submittedCode,
    secret
  );

  const submittedBuffer = Buffer.from(submittedCodeHash, "hex");
  const storedBuffer = Buffer.from(storedCodeHash, "hex");

  return crypto.timingSafeEqual(submittedBuffer, storedBuffer);
};

export const generateVerificationExpiry = () => {
  return new Date(Date.now() + VERIFICATION_CODE_EXPIRY);
};