
import {
  generateCsrfToken,
  compareCsrfToken,
} from "../utils/csrf.js";

let passed = 0;
let failed = 0;

const test = (description, callback) => {
  try {
    if (!callback()) {
      throw new Error("Test returned false.");
    }

    console.log(`PASS: ${description}`);
    passed++;
  } catch (error) {
    console.error(`FAIL: ${description}`);
    console.error(error.message);
    failed++;
  }
};

// 1. Token generation
const token = generateCsrfToken();

test("Generates a CSRF token", () => typeof token === "string");

// 2. Token length
test("Generates a 64-character token", () => token.length === 64);

// 3. Token format
test("Generates a valid hexadecimal token", () => /^[a-f0-9]{64}$/i.test(token));

// 4. Token uniqueness
test("Generates unique tokens", () => generateCsrfToken() !== token);

// 5. Correct token comparison
test("Accepts matching tokens", () => compareCsrfToken(token, token));

// 6. Incorrect token comparison
test("Rejects different tokens", () => compareCsrfToken(token, generateCsrfToken()) === false);

// 7. Malformed submitted token
test("Rejects malformed submitted tokens", () => compareCsrfToken("invalid", token) === false);

// 8. Malformed stored token
test("Rejects malformed stored tokens", () => compareCsrfToken(token, "invalid") === false);

// 9. Missing submitted token
test("Rejects missing submitted tokens", () => compareCsrfToken(undefined, token) === false);

// 10. Missing stored token
test("Rejects missing stored tokens", () => compareCsrfToken(token, undefined) === false);

// 11. Empty tokens
test("Rejects empty tokens", () => compareCsrfToken("", "") === false);

// 12. Uppercase hexadecimal comparison
test("Accepts equivalent uppercase hexadecimal tokens", () => compareCsrfToken(token, token.toUpperCase()));

console.log(`Total tests: ${passed + failed}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
 