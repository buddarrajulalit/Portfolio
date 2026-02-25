import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Server-side validation
function validateFormData(data: ContactFormData): string | null {
  if (!data.name || data.name.trim().length < 2) return "Name must be at least 2 characters long";
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return "Please provide a valid email address";
  if (!data.subject || data.subject.trim().length < 3) return "Subject must be at least 3 characters long";
  if (!data.message || data.message.trim().length < 10) return "Message must be at least 10 characters long";
  if (data.name.length > 100) return "Name is too long";
  if (data.email.length > 200) return "Email is too long";
  if (data.subject.length > 200) return "Subject is too long";
  if (data.message.length > 5000) return "Message is too long";
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message }: ContactFormData = body;

    // Validate input
    const validationError = validateFormData({ name, email, subject, message });
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    // Only attempt to send if credentials are real (not placeholder values)
    const credentialsConfigured =
      emailUser &&
      emailPass &&
      !emailUser.includes("your_email") &&
      !emailPass.includes("your_app_password");

    if (credentialsConfigured) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: emailUser, pass: emailPass },
      });

      // Email to portfolio owner
      await transporter.sendMail({
        from: `"Portfolio Contact" <${emailUser}>`,
        to: process.env.EMAIL_TO || emailUser,
        replyTo: email,
        subject: `[Portfolio] ${subject} - from ${name}`,
        html: `
                <!DOCTYPE html><html><head><style>
                  body{font-family:Inter,sans-serif;background:#0a0a0f;color:#f8fafc;margin:0;padding:0}
                  .container{max-width:600px;margin:0 auto;padding:40px 20px}
                  .header{background:linear-gradient(135deg,#6366f1,#d946ef);padding:30px;border-radius:16px 16px 0 0;text-align:center}
                  .header h1{margin:0;font-size:24px;color:white}
                  .body{background:#111127;padding:30px;border-radius:0 0 16px 16px;border:1px solid rgba(99,102,241,0.2);border-top:none}
                  .field{margin-bottom:20px}
                  .label{font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#6366f1;font-weight:600;margin-bottom:6px}
                  .value{color:#f8fafc;font-size:15px;line-height:1.6;background:rgba(99,102,241,0.08);padding:12px 16px;border-radius:8px;border-left:3px solid #6366f1}
                  .footer{text-align:center;margin-top:24px;color:#64748b;font-size:13px}
                </style></head><body>
                  <div class="container">
                    <div class="header"><h1>✉️ New Portfolio Message</h1></div>
                    <div class="body">
                      <div class="field"><div class="label">From</div><div class="value">${name.trim()}</div></div>
                      <div class="field"><div class="label">Email</div><div class="value">${email.trim()}</div></div>
                      <div class="field"><div class="label">Subject</div><div class="value">${subject.trim()}</div></div>
                      <div class="field"><div class="label">Message</div><div class="value">${message.trim().replace(/\n/g, "<br>")}</div></div>
                    </div>
                    <div class="footer"><p>Sent from portfolio contact form · ${new Date().toLocaleString()}</p></div>
                  </div>
                </body></html>`,
      });

      // Auto-reply to sender
      await transporter.sendMail({
        from: `"Lalit Buddarraju" <${emailUser}>`,
        to: email,
        subject: "Thanks for reaching out! I'll get back to you soon 🚀",
        html: `
                <!DOCTYPE html><html><head><style>
                  body{font-family:Inter,sans-serif;background:#0a0a0f;color:#f8fafc;margin:0;padding:0}
                  .container{max-width:600px;margin:0 auto;padding:40px 20px}
                  .header{background:linear-gradient(135deg,#6366f1,#d946ef);padding:40px 30px;border-radius:16px 16px 0 0;text-align:center}
                  .header h1{margin:0 0 8px;font-size:28px;color:white}
                  .header p{margin:0;color:rgba(255,255,255,0.8);font-size:16px}
                  .body{background:#111127;padding:30px;border-radius:0 0 16px 16px;border:1px solid rgba(99,102,241,0.2);border-top:none}
                  p{color:#94a3b8;line-height:1.7;margin-bottom:16px}
                  .highlight{color:#f8fafc;font-weight:500}
                  .btn{display:inline-block;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;margin-right:10px}
                  .btn-primary{background:linear-gradient(135deg,#6366f1,#d946ef);color:white}
                  .footer{text-align:center;margin-top:24px;color:#64748b;font-size:13px}
                </style></head><body>
                  <div class="container">
                    <div class="header">
                      <h1>Hey, ${name.trim().split(" ")[0]}! 👋</h1>
                      <p>Thank you for getting in touch!</p>
                    </div>
                    <div class="body">
                      <p>I've received your message about <span class="highlight">"${subject.trim()}"</span> and I'll get back to you within <span class="highlight">24–48 hours</span>.</p>
                      <p>In the meantime, feel free to check out my work or connect with me!</p>
                      <div>
                        <a href="https://github.com/buddarrajulalit" class="btn btn-primary">GitHub Profile</a>
                        <a href="https://linkedin.com/in/buddarraju-lalit-56a976235" class="btn" style="border:1px solid rgba(99,102,241,0.4);color:#a5b4fc;">LinkedIn</a>
                      </div>
                    </div>
                    <div class="footer"><p>— Lalit Buddarraju | AI &amp; Full Stack Developer</p></div>
                  </div>
                </body></html>`,
      });
    } else {
      // Email not configured yet — log submission to server console
      console.log("📬 [Contact Form] Email credentials not configured. Submission received:");
      console.log(`  Name:    ${name}`);
      console.log(`  Email:   ${email}`);
      console.log(`  Subject: ${subject}`);
      console.log(`  Message: ${message}`);
    }

    return NextResponse.json(
      { message: "Message sent successfully! I'll get back to you soon." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again or contact me directly." },
      { status: 500 }
    );
  }
}
