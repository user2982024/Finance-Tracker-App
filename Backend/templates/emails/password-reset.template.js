
const escapeHtml = (value) => {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
};

const passwordResetEmailTemplate = ({ fullName, resetUrl }) => {
  if (
    typeof fullName !== "string" ||
    typeof resetUrl !== "string" ||
    !resetUrl.trim()
  ) {
    throw new Error("Invalid password reset email data.");
  }

  const safeName = escapeHtml(fullName);
  const safeResetUrl = escapeHtml(resetUrl);

  const subject = "Reset Your Finance Tracker Password";

  const text = `
Hello ${fullName},

We received a request to reset your Finance Tracker account password.

Click the link below to create a new password:

${resetUrl}

This link expires in 15 minutes.

If you did not request a password reset, you can safely ignore this email. Your password will remain unchanged.

For security reasons, never share your password reset link with anyone.

Best regards,
Finance Tracker Team
  `.trim();

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #f4f7f5;
  font-family: Arial, Helvetica, sans-serif;
">

  <table
    role="presentation"
    width="100%"
    cellspacing="0"
    cellpadding="0"
    border="0"
    style="background-color: #f4f7f5; padding: 35px 15px;"
  >
    <tr>
      <td align="center">

        <table
          role="presentation"
          width="100%"
          cellspacing="0"
          cellpadding="0"
          border="0"
          style="
            max-width: 560px;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
          "
        >

          <!-- Header -->
          <tr>
            <td
              align="center"
              style="
                background-color: #15803d;
                padding: 30px 20px;
              "
            >
              <h1 style="
                color: #ffffff;
                margin: 0;
                font-size: 25px;
                font-weight: bold;
              ">
                Finance Tracker
              </h1>

              <p style="
                color: #dcfce7;
                margin: 8px 0 0;
                font-size: 13px;
              ">
                Take control of your finances.
              </p>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 35px 30px;">

              <h2 style="
                color: #166534;
                margin: 0 0 20px;
                font-size: 22px;
              ">
                Password Reset Request
              </h2>

              <p style="
                color: #374151;
                font-size: 15px;
                line-height: 1.7;
              ">
                Hello ${safeName},
              </p>

              <p style="
                color: #374151;
                font-size: 15px;
                line-height: 1.7;
              ">
                We received a request to reset the password
                associated with your Finance Tracker account.
                Click the button below to create a new password.
              </p>

              <!-- Reset Button -->
              <table
                role="presentation"
                cellspacing="0"
                cellpadding="0"
                border="0"
                align="center"
                style="margin: 30px auto;"
              >
                <tr>
                  <td
                    align="center"
                    bgcolor="#15803d"
                    style="border-radius: 7px;"
                  >
                    <a
                      href="${safeResetUrl}"
                      target="_blank"
                      style="
                        display: inline-block;
                        padding: 15px 30px;
                        color: #ffffff;
                        text-decoration: none;
                        font-size: 15px;
                        font-weight: bold;
                      "
                    >
                      Reset My Password
                    </a>
                  </td>
                </tr>
              </table>

              <p style="
                color: #6b7280;
                font-size: 13px;
                line-height: 1.7;
              ">
                This password reset link will expire in
                <strong>15 minutes</strong>.
              </p>

              <p style="
                color: #374151;
                font-size: 14px;
                line-height: 1.7;
              ">
                If the button doesn't work, copy and paste
                the following link into your browser:
              </p>

              <p style="
                word-break: break-all;
                font-size: 13px;
                line-height: 1.6;
              ">
                <a
                  href="${safeResetUrl}"
                  style="color: #15803d;"
                >
                  ${safeResetUrl}
                </a>
              </p>

              <!-- Security Notice -->
              <table
                role="presentation"
                width="100%"
                cellspacing="0"
                cellpadding="0"
                border="0"
                style="
                  background-color: #f0fdf4;
                  border-left: 4px solid #15803d;
                  margin-top: 25px;
                "
              >
                <tr>
                  <td style="padding: 15px;">

                    <p style="
                      color: #166534;
                      font-size: 13px;
                      line-height: 1.7;
                      margin: 0;
                    ">
                      <strong>Security Notice</strong><br>
                      If you did not request a password reset,
                      you can safely ignore this email.
                      Your existing password will remain unchanged.
                      Never share this reset link with anyone.
                    </p>

                  </td>
                </tr>
              </table>

              <p style="
                color: #374151;
                font-size: 14px;
                line-height: 1.7;
                margin-top: 30px;
              ">
                Best regards,<br>
                <strong>Finance Tracker Team</strong>
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td
              align="center"
              style="
                background-color: #f9fafb;
                padding: 20px;
                border-top: 1px solid #e5e7eb;
              "
            >
              <p style="
                color: #9ca3af;
                font-size: 11px;
                margin: 0;
                line-height: 1.6;
              ">
                This is an automated security email.
                Please do not reply to this message.
              </p>

              <p style="
                color: #9ca3af;
                font-size: 11px;
                margin: 8px 0 0;
              ">
                &copy; Finance Tracker. All rights reserved.
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
  `;

  return {
    subject,
    text,
    html,
  };
};

export default passwordResetEmailTemplate;
