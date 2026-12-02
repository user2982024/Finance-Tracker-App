const verificationEmailTemplate = ({ fullName, verificationCode }) => {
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

  if (!/^\d{8}$/.test(verificationCode)) {
    throw new Error("Invalid email verification code.");
  }

  const subject = "Verify your Finance Tracker account";

  const safeFullName = escapeHtml(fullName);

  const text = `
Hello ${fullName},

Thank you for creating your Finance Tracker account.

Your email verification code is:

${verificationCode}

This code expires in 10 minutes.

If you did not create this account, you can safely ignore this email.

Finance Tracker
Personal Finance Management
  `.trim();

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #f4f7f5;
  font-family: Arial, Helvetica, sans-serif;
  color: #1f2937;
">

  <table
    role="presentation"
    width="100%"
    cellspacing="0"
    cellpadding="0"
    border="0"
    style="background-color: #f4f7f5; padding: 40px 12px;"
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
            max-width: 520px;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
          "
        >

          <!-- Header -->
          <tr>
            <td align="center" style="padding: 32px 24px 24px;">

              <h1 style="
                margin: 0;
                color: #15803d;
                font-size: 26px;
                font-weight: 700;
              ">
                Finance Tracker
              </h1>

              <p style="
                margin: 8px 0 0;
                color: #6b7280;
                font-size: 12px;
                letter-spacing: 1px;
              ">
                PERSONAL FINANCE MANAGEMENT
              </p>

            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding: 0 32px;">
              <div style="
                height: 1px;
                background-color: #e5e7eb;
              "></div>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 32px;">

              <h2 style="
                margin: 0 0 16px;
                font-size: 21px;
                color: #111827;
              ">
                Verify your email address
              </h2>

              <p style="
                margin: 0 0 16px;
                font-size: 15px;
                line-height: 1.7;
                color: #4b5563;
              ">
                Hello ${safeFullName},
              </p>

              <p style="
                margin: 0 0 24px;
                font-size: 15px;
                line-height: 1.7;
                color: #4b5563;
              ">
                Thank you for creating your Finance Tracker account.
                Please use the verification code below to verify
                your email address.
              </p>

              <!-- Verification Code -->
              <table
                role="presentation"
                width="100%"
                cellspacing="0"
                cellpadding="0"
                border="0"
                style="
                  background-color: #f0fdf4;
                  border: 1px solid #bbf7d0;
                  border-radius: 8px;
                "
              >
                <tr>
                  <td align="center" style="padding: 24px 16px;">

                    <p style="
                      margin: 0 0 12px;
                      color: #166534;
                      font-size: 12px;
                      font-weight: 700;
                      letter-spacing: 1px;
                    ">
                      YOUR VERIFICATION CODE
                    </p>

                    <p style="
                      margin: 0;
                      color: #15803d;
                      font-size: 32px;
                      font-weight: 700;
                      letter-spacing: 7px;
                    ">
                      ${verificationCode}
                    </p>

                    <p style="
                      margin: 14px 0 0;
                      color: #6b7280;
                      font-size: 13px;
                    ">
                      This code expires in 10 minutes.
                    </p>

                  </td>
                </tr>
              </table>

              <p style="
                margin: 24px 0 0;
                font-size: 13px;
                line-height: 1.7;
                color: #6b7280;
              ">
                If you did not create this account, you can safely
                ignore this email.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="
              padding: 20px 24px;
              background-color: #f9fafb;
              border-top: 1px solid #e5e7eb;
            ">

              <p style="
                margin: 0;
                color: #6b7280;
                font-size: 12px;
              ">
                Finance Tracker
              </p>

              <p style="
                margin: 6px 0 0;
                color: #9ca3af;
                font-size: 11px;
              ">
                Automated security notification.
                Please do not reply to this email.
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
  `.trim();

  return {
    subject,
    text,
    html,
  };
};

export default verificationEmailTemplate;
