const recipient = "mansarayumar12@gmail.com";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { error: "Enter a valid email and message." },
      { status: 400 },
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return Response.json(
      { error: "Enter a valid email and message." },
      { status: 400 },
    );
  }

  const email =
    "email" in payload && typeof payload.email === "string"
      ? payload.email.trim()
      : "";
  const message =
    "message" in payload && typeof payload.message === "string"
      ? payload.message.trim()
      : "";

  if (
    email.length > 254 ||
    !emailPattern.test(email) ||
    /[\r\n]/.test(email) ||
    message.length === 0 ||
    message.length > 5000
  ) {
    return Response.json(
      {
        error:
          "Enter a valid email address and a message of up to 5,000 characters.",
      },
      { status: 400 },
    );
  }

  const emailConfig = {
    NEXT_PUBLIC_EMAILJS_SERVICE_ID:
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim(),
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID:
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim(),
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY:
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim(),
    EMAILJS_PRIVATE_KEY: process.env.EMAILJS_PRIVATE_KEY?.trim(),
  };
  const missingConfig = Object.entries(emailConfig)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missingConfig.length > 0) {
    console.error("Contact email configuration is missing variables.", {
      missing: missingConfig,
    });
    return Response.json(
      { error: "Email sending is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const {
    NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
    EMAILJS_PRIVATE_KEY,
  } = emailConfig;

  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        template_id: NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        user_id: NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
        accessToken: EMAILJS_PRIVATE_KEY,
        template_params: {
          email,
          from_email: email,
          reply_to: email,
          to_email: recipient,
          message: `Reply to: ${email}\n\n${message}`,
        },
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Contact email provider rejected the message.", {
        status: response.status,
      });
      return Response.json(
        { error: "We couldn’t send your message. Please try again." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact email provider request failed.", error);
    return Response.json(
      { error: "We couldn’t send your message. Please try again." },
      { status: 502 },
    );
  }
}
