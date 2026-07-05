import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend with the API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    // Validate inputs
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      );
    }

    // Prepare recipient
    const recipient = process.env.CONTACT_EMAIL_TO || 'hello@forgefitness.com';

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'Forge Fitness Contact Form <onboarding@resend.dev>', // Use verified domain in production
      to: recipient,
      subject: `New Website Inquiry: ${subject}`,
      replyTo: email,
      text: `
Name:
${name}

Email:
${email}

Subject:
${subject}

Message:
${message}
      `,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || 'Failed to send message.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    console.error('Contact Form Error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
