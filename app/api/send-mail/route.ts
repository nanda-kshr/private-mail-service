import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const authHeader = request.headers.get("Authorization");
  const apiKey = authHeader ? Buffer.from(authHeader, "base64").toString() : "";

  if (apiKey !== process.env.API_KEY) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { to, subject, text, html } = await request.json();

  if (!to || !subject || (!text && !html)) {
    return Response.json(
      { error: "Missing required fields: to, subject, and text or html" },
      { status: 400 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.GOOGLE_APP_PASSWORD,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject,
      text,
      html,
    });

    return Response.json({ messageId: info.messageId });
  } catch (error) {
    return Response.json(
      { error: "Failed to send email", details: String(error) },
      { status: 500 }
    );
  }
}
