import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Name, email, subject, and message are required." },
        { status: 400 }
      );
    }

    // In production, integrate with an email service like Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'Le Manuia <noreply@lemanuia.org>',
    //   to: ['info@lemanuia.org'],
    //   subject: `Contact Form: ${subject}`,
    //   html: `<p><strong>From:</strong> ${name} (${email})</p>
    //          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
    //          <p><strong>Subject:</strong> ${subject}</p>
    //          <p><strong>Message:</strong></p>
    //          <p>${message}</p>`,
    // });

    console.log("Contact form submission:", { name, email, phone, subject, message });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
