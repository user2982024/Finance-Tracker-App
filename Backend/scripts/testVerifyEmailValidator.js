
import { verifyEmailSchema } from "../validators/auth.validator.js";

const testCases = [
  {
    name: "Valid verification code",
    data: { verificationCode: "12345678" },
    expected: true,
  },
  {
    name: "Code with leading zero",
    data: { verificationCode: "01234567" },
    expected: true,
  },
  {
    name: "Code containing letters",
    data: { verificationCode: "1234ABCD" },
    expected: false,
  },
  {
    name: "Code with seven digits",
    data: { verificationCode: "1234567" },
    expected: false,
  },
  {
    name: "Code with nine digits",
    data: { verificationCode: "123456789" },
    expected: false,
  },
  {
    name: "Empty verification code",
    data: { verificationCode: "" },
    expected: false,
  },
  {
    name: "Missing verification code",
    data: {},
    expected: false,
  },
  {
    name: "Unexpected additional field",
    data: {
      verificationCode: "12345678",
      email: "test@example.com",
    },
    expected: false,
  },
];

let passed = 0;

for (const test of testCases) {
  const result = verifyEmailSchema.safeParse(test.data);
  const success = result.success === test.expected;

  console.log(
    `${success ? "PASS" : "FAIL"}: ${test.name}`
  );

  if (success) passed++;
}

console.log(`\nResults: ${passed}/${testCases.length} tests passed`);

if (passed !== testCases.length) {
  process.exitCode = 1;
}
