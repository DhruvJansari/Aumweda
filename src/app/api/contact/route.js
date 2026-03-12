import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();

    const { name, email, phone, type, message } = body;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const htmlTemplate = `
    
    <div style="font-family:Arial,sans-serif;background:#f6f8f6;padding:40px">

      <div style="max-width:720px;margin:auto;background:white;border-radius:1px;overflow:hidden">

        <div style="background:#2f4f3f;padding:20px;color:white;text-align:center">
          <h2 style="margin:0">New Contact Enquiry</h2>
        </div>

        <div style="padding:30px">

          <p style="font-size:15px;color:#333">
            A new message has been submitted from the website contact form.
          </p>

          <table style="width:100%;border-collapse:collapse;margin-top:20px">

            <tr>
              <td style="padding:10px;border-bottom:1px solid #eee;font-weight:bold;color:#2f4f3f">Name</td>
              <td style="padding:10px;border-bottom:1px solid #eee">${name}</td>
            </tr>

            <tr>
              <td style="padding:10px;border-bottom:1px solid #eee;font-weight:bold;color:#2f4f3f">Email</td>
              <td style="padding:10px;border-bottom:1px solid #eee">${email}</td>
            </tr>

            <tr>
              <td style="padding:10px;border-bottom:1px solid #eee;font-weight:bold;color:#2f4f3f">Phone</td>
              <td style="padding:10px;border-bottom:1px solid #eee">${phone}</td>
            </tr>

            <tr>
              <td style="padding:10px;border-bottom:1px solid #eee;font-weight:bold;color:#2f4f3f">Enquiry Type</td>
              <td style="padding:10px;border-bottom:1px solid #eee">${type}</td>
            </tr>

          </table>

          <div style="margin-top:25px">
            <h4 style="color:#2f4f3f;margin-bottom:10px">Message</h4>
            <p style="background:#f6f8f6;padding:15px;border-radius:6px;color:#333">
              ${message}
            </p>
          </div>

        </div>

        <div style="background:#f6f8f6;padding:15px;text-align:center;font-size:12px;color:#777">
          Aumveda Wellness Website Contact Form
        </div>

      </div>

    </div>

    `;

    await transporter.sendMail({
      from: `"Aumveda Website" <${process.env.SMTP_EMAIL}>`,
      to: process.env.CLIENT_EMAIL,
      replyTo: email,
      subject: `New Contact Enquiry from ${name}`,
      html: htmlTemplate,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.log(error);
    return Response.json({ success: false });
  }
}
