import { NextRequest, NextResponse } from "next/server";

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
}

// Email configuration - set these in environment variables
const RECIPIENT_EMAIL = process.env.CONTACT_EMAIL || "crawfordconstruction@blueyonder.co.uk";
const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@ajcrawford-construction.vercel.app";

// Rate limiting - simple in-memory store (use Redis in production for multiple instances)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return false;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  record.count++;
  return false;
}

function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "") // Remove potential HTML tags
    .trim()
    .slice(0, 5000); // Limit length
}

function validateFormData(data: ContactFormData): { valid: boolean; error?: string } {
  if (!data.name || data.name.trim().length < 2) {
    return { valid: false, error: "Name is required (minimum 2 characters)" };
  }

  if (!data.email || !validateEmail(data.email)) {
    return { valid: false, error: "Valid email address is required" };
  }

  if (!data.message || data.message.trim().length < 10) {
    return { valid: false, error: "Message is required (minimum 10 characters)" };
  }

  if (data.phone && !/^[\d\s+()-]{7,20}$/.test(data.phone)) {
    return { valid: false, error: "Invalid phone number format" };
  }

  return { valid: true };
}

async function sendEmail(data: ContactFormData): Promise<boolean> {
  // Check if AWS SES is configured
  if (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY && process.env.AWS_REGION) {
    return sendWithAWSSES(data);
  }

  // Check if Resend is configured
  if (process.env.RESEND_API_KEY) {
    return sendWithResend(data);
  }

  // Check if SendGrid is configured
  if (process.env.SENDGRID_API_KEY) {
    return sendWithSendGrid(data);
  }

  // No email service configured - log for development
  console.log("=== Contact Form Submission ===");
  console.log(`From: ${data.name} <${data.email}>`);
  console.log(`Phone: ${data.phone || "Not provided"}`);
  console.log(`Service: ${data.service || "Not specified"}`);
  console.log(`Message: ${data.message}`);
  console.log("================================");
  console.log("Note: No email service configured. Set up AWS SES, Resend, or SendGrid.");

  // Return true in development to test the form
  return process.env.NODE_ENV === "development";
}

async function sendWithAWSSES(data: ContactFormData): Promise<boolean> {
  // AWS SES integration - requires @aws-sdk/client-ses package
  // Install with: npm install @aws-sdk/client-ses
  // Then uncomment the code below and remove the console.log
  console.log("AWS SES configured but @aws-sdk/client-ses not installed");
  console.log("Install with: npm install @aws-sdk/client-ses");
  console.log("Form data:", data);

  // Uncomment when AWS SDK is installed:
  /*
  try {
    const { SESClient, SendEmailCommand } = await import("@aws-sdk/client-ses");

    const client = new SESClient({
      region: process.env.AWS_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });

    const emailBody = formatEmailBody(data);

    const command = new SendEmailCommand({
      Source: FROM_EMAIL,
      Destination: {
        ToAddresses: [RECIPIENT_EMAIL],
      },
      Message: {
        Subject: {
          Data: `New Enquiry: ${data.service || "General"} - ${data.name}`,
          Charset: "UTF-8",
        },
        Body: {
          Html: {
            Data: emailBody,
            Charset: "UTF-8",
          },
          Text: {
            Data: formatPlainTextBody(data),
            Charset: "UTF-8",
          },
        },
      },
      ReplyToAddresses: [data.email],
    });

    await client.send(command);
    return true;
  } catch (error) {
    console.error("AWS SES Error:", error);
    return false;
  }
  */
  return false;
}

async function sendWithResend(data: ContactFormData): Promise<boolean> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: RECIPIENT_EMAIL,
        subject: `New Enquiry: ${data.service || "General"} - ${data.name}`,
        html: formatEmailBody(data),
        text: formatPlainTextBody(data),
        reply_to: data.email,
      }),
    });

    return response.ok;
  } catch (error) {
    console.error("Resend Error:", error);
    return false;
  }
}

async function sendWithSendGrid(data: ContactFormData): Promise<boolean> {
  try {
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: RECIPIENT_EMAIL }] }],
        from: { email: FROM_EMAIL },
        subject: `New Enquiry: ${data.service || "General"} - ${data.name}`,
        content: [
          { type: "text/plain", value: formatPlainTextBody(data) },
          { type: "text/html", value: formatEmailBody(data) },
        ],
        reply_to: { email: data.email },
      }),
    });

    return response.ok;
  } catch (error) {
    console.error("SendGrid Error:", error);
    return false;
  }
}

function formatEmailBody(data: ContactFormData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #1A1A1A; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #1E3A5F; color: white; padding: 20px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; }
        .content { padding: 30px; background: #F5F5F0; }
        .field { margin-bottom: 20px; }
        .label { font-weight: bold; color: #1E3A5F; margin-bottom: 5px; }
        .value { background: white; padding: 10px; border-radius: 5px; }
        .footer { text-align: center; padding: 20px; color: #6B7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Website Enquiry</h1>
        </div>
        <div class="content">
          <div class="field">
            <div class="label">Name</div>
            <div class="value">${sanitizeInput(data.name)}</div>
          </div>
          <div class="field">
            <div class="label">Email</div>
            <div class="value"><a href="mailto:${sanitizeInput(data.email)}">${sanitizeInput(data.email)}</a></div>
          </div>
          ${data.phone ? `
          <div class="field">
            <div class="label">Phone</div>
            <div class="value"><a href="tel:${sanitizeInput(data.phone)}">${sanitizeInput(data.phone)}</a></div>
          </div>
          ` : ""}
          ${data.service ? `
          <div class="field">
            <div class="label">Service Interested In</div>
            <div class="value">${sanitizeInput(data.service)}</div>
          </div>
          ` : ""}
          <div class="field">
            <div class="label">Message</div>
            <div class="value">${sanitizeInput(data.message).replace(/\n/g, "<br>")}</div>
          </div>
        </div>
        <div class="footer">
          This enquiry was submitted via the A & J Crawford Construction website
        </div>
      </div>
    </body>
    </html>
  `;
}

function formatPlainTextBody(data: ContactFormData): string {
  return `
New Website Enquiry
==================

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "Not provided"}
Service: ${data.service || "Not specified"}

Message:
${data.message}

--
This enquiry was submitted via the A & J Crawford Construction website
  `.trim();
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ||
               request.headers.get("x-real-ip") ||
               "unknown";

    // Check rate limit
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    // Parse request body
    const body = await request.json();
    const formData: ContactFormData = {
      name: sanitizeInput(body.name || ""),
      email: sanitizeInput(body.email || ""),
      phone: body.phone ? sanitizeInput(body.phone) : undefined,
      service: body.service ? sanitizeInput(body.service) : undefined,
      message: sanitizeInput(body.message || ""),
    };

    // Validate form data
    const validation = validateFormData(formData);
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, error: validation.error },
        { status: 400 }
      );
    }

    // Send email
    const sent = await sendEmail(formData);

    if (!sent) {
      return NextResponse.json(
        { success: false, error: "Failed to send message. Please try again or call us directly." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for your enquiry. We'll get back to you within 24 hours.",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
