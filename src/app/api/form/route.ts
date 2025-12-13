import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { saveContactForm, saveQuoteForm } from '../../../lib/db/forms';
import { EmailRequestData, ApiResponse, QuoteFormData, ContactFormData, FormType } from '../../../types';

const getStyledEmailTemplate = (contentHtml: string) => {
  return `
    <!DOCTYPE html>
    <html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
    <head>
      <title>Email Notification</title>
      <meta http-equiv="X-UA-Compatible" content="IE=edge" />
      <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <style type="text/css">
        #outlook a { padding: 0; }
        body { margin: 0; padding: 0; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
        table, td { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
        img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
        p { display: block; margin: 13px 0; }
      </style>
      <style type="text/css">
        @media only screen and (min-width:480px) {
          .mj-column-per-100 { width: 100% !important; max-width: 100%; }
        }
      </style>
      <style type="text/css">
        @media only screen and (max-width:480px) {
          table.mj-full-width-mobile { width: 100% !important; }
          td.mj-full-width-mobile { width: auto !important; }
        }
        .content-box {
            background-color: #f4f4f4;
            padding: 15px;
            border-radius: 8px;
            white-space: pre-wrap;
            font-family: Helvetica, Arial, sans-serif;
            font-size: 16px;
            line-height: 24px;
        }
      </style>
      <style type="text/css">
        a, span, td, th { -webkit-font-smoothing: antialiased !important; -moz-osx-font-smoothing: grayscale !important; }
      </style>
    </head>

    <body style="background-color:#ffffff;">
      <div style="background-color:#ffffff;">
        <div style="margin:0px auto;max-width:600px;">
          <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;">
            <tbody>
              <tr>
                <td style="direction:ltr;font-size:0px;padding:20px 0;padding-bottom:0px;text-align:center;">
                  <div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;">
                    <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%">
                      <tbody>
                        <tr>
                          <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                            <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:collapse;border-spacing:0px;">
                              <tbody>
                                <tr>
                                
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style="margin:0px auto;max-width:600px;">
          <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;">
            <tbody>
              <tr>
                <td style="direction:ltr;font-size:0px;padding:20px 0;text-align:center;">
                  <div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;">
                    <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%">
                      <tbody>
                        <tr>
                          <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                            <div style="font-family:Helvetica, Arial, sans-serif;font-size:18px;font-weight:400;line-height:24px;text-align:left;color:#434245;">
                                ${contentHtml}
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                            <div style="font-family:Helvetica, Arial, sans-serif;font-size:18px;font-weight:bold;line-height:24px;text-align:left;color:#434245;">The Make It Web Team</div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style="margin:0px auto;max-width:600px;">
          <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;">
            <tbody>
              <tr>
                <td style="direction:ltr;font-size:0px;padding:20px 0;padding-top:0;text-align:center;">
                  <div class="mj-column-per-100 mj-outlook-group-fix" style="font-size:0px;text-align:left;direction:ltr;display:inline-block;vertical-align:top;width:100%;">
                    <table border="0" cellpadding="0" cellspacing="0" role="presentation" style="vertical-align:top;" width="100%">
                      <tbody>
                        <tr>
                          <td style="font-size:0px;padding:10px 25px;word-break:break-word;">
                            <p style="border-top: dashed 1px lightgrey; font-size: 1px; margin: 0px auto; width: 100%;">
                            </p>
                          </td>
                        </tr>
                        <tr>
                          <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                            <div style="font-family:Helvetica, Arial, sans-serif;font-size:14px;font-weight:400;line-height:24px;text-align:left;color:#999999;">Have questions or need help? Email us at <a href="mailto:info@codedmails.com" style="color: #2e58ff; text-decoration: none;"> info@codedmails.com </a></div>
                          </td>
                        </tr>
                        <tr>
                          <td align="left" style="font-size:0px;padding:10px 25px;word-break:break-word;">
                            <div style="font-family:Helvetica, Arial, sans-serif;font-size:14px;font-weight:400;line-height:24px;text-align:left;color:#999999;">123 Medalling Jr., Suite 100, Parrot Park, CA 12345<br /> © 2024 [Your Company Name] Inc.</div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        </div>
    </body>
    </html>
  `;
};

const generateEmailContent = (data: EmailRequestData, isClientEmail: boolean) => {
  let subject = '';
  let contentHtml = '';
  let recipientEmail = '';
  let dynamicBody = '';

  if (data.formType === 'quote') {
    const quoteData = data as QuoteFormData;
    recipientEmail = quoteData.email;

    if (isClientEmail) {
      subject = `Confirmation: Your Quote Request for ${quoteData.serviceType} has been received`;
      dynamicBody = `
        <h1 style="margin: 0; font-size: 24px; line-height: normal; font-weight: bold;">Thank You For Your Quote Request!</h1>
        <p>Hi ${quoteData.fullName},</p>
        <p>We have successfully received your request for a quote on ${quoteData.serviceType}.</p>
        <p>We will review your project details and get back to you within 1-2 business days with an estimate.</p>
        <p><strong>Your Project Summary:</strong></p>
        <ul style="padding-left: 20px;">
          <li><strong>Service:</strong> ${quoteData.serviceType}</li>
          <li><strong>Budget:</strong> ${quoteData.budget}</li>
          <li><strong>Timeline:</strong> ${quoteData.timeline}</li>
        </ul>
        <p>If you have any urgent changes, please reply to this email.</p>
        <p>Best regards,</p>
      `;
    } else {
      subject = `NEW QUOTE REQUEST: ${quoteData.serviceType} (${quoteData.budget})`;
      dynamicBody = `
        <h1 style="margin: 0; font-size: 24px; line-height: normal; font-weight: bold;">New Quote Request Received</h1>
        <p><strong>From:</strong> ${quoteData.fullName}</p>
        <p><strong>Email:</strong> ${quoteData.email}</p>
        <p><strong>Company:</strong> ${quoteData.company || 'N/A'}</p>
        <hr style="border-top: 1px solid #eeeeee; margin: 15px 0;" />
        <p><strong>Service Type:</strong> ${quoteData.serviceType}</p>
        <p><strong>Budget:</strong> ${quoteData.budget}</p>
        <p><strong>Timeline:</strong> ${quoteData.timeline}</p>
        <hr style="border-top: 1px solid #eeeeee; margin: 15px 0;" />
        <p><strong>Project Description:</strong></p>
        <div class="content-box">${quoteData.projectDescription}</div>
      `;
    }
  } else if (data.formType === 'contact') {
    const contactData = data as ContactFormData;
    recipientEmail = contactData.workEmail;

    if (isClientEmail) {
      subject = `Confirmation: We received your message regarding ${contactData.subject}`;
      dynamicBody = `
        <h1 style="margin: 0; font-size: 24px; line-height: normal; font-weight: bold;">Message Received!</h1>
        <p>Hi ${contactData.fullName},</p>
        <p>Thank you for reaching out to us. We have received your message and will respond as soon as possible, typically within 24 hours.</p>
        <p><strong>Your Subject:</strong> ${contactData.subject}</p>
        <p><strong>Your Message:</strong></p>
        <div class="content-box">${contactData.message}</div>
        <p>Best regards,</p>
      `;
    } else {
      subject = `NEW CONTACT MESSAGE: ${contactData.subject}`;
      dynamicBody = `
        <h1 style="margin: 0; font-size: 24px; line-height: normal; font-weight: bold;">New Contact Message</h1>
        <p><strong>From:</strong> ${contactData.fullName}</p>
        <p><strong>Work Email:</strong> ${contactData.workEmail}</p>
        <p><strong>Subject:</strong> ${contactData.subject}</p>
        <hr style="border-top: 1px solid #eeeeee; margin: 15px 0;" />
        <p><strong>Message:</strong></p>
        <div class="content-box">${contactData.message}</div>
      `;
    }
  }
  
  contentHtml = dynamicBody;

  return { subject, html: getStyledEmailTemplate(contentHtml), recipientEmail };
};

const sendMail = async (to: string, data: EmailRequestData, isClientEmail: boolean) => {
    const { subject, html, recipientEmail } = generateEmailContent(data, isClientEmail);

    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const host = process.env.EMAIL_HOST;
    const port = process.env.EMAIL_PORT;

    if (!user || !pass || !host || !port) {
        throw new Error('Email credentials not configured');
    }

    if (!recipientEmail && isClientEmail) {
        throw new Error('Client email is missing for confirmation email');
    }

    const transporter = nodemailer.createTransport({
        host: host,
        port: parseInt(port),
        secure: parseInt(port) === 465,
        auth: { user, pass },
    });

    const mailOptions = {
        from: user,
        to: to,
        replyTo: isClientEmail ? user : recipientEmail,
        subject: subject,
        html: html,
    };
    
    await transporter.sendMail(mailOptions);
};

export async function POST(request: NextRequest) {
  try {
    const data = (await request.json()) as EmailRequestData;

    let clientEmail: string;

    if (data.formType === 'quote') {
      await saveQuoteForm(data);
      clientEmail = (data as QuoteFormData).email;
    } else if (data.formType === 'contact') {
      await saveContactForm(data);
      clientEmail = (data as ContactFormData).workEmail;
    } else {
        return NextResponse.json({ success: false, message: 'Invalid form type' }, { status: 400 });
    }

    await sendMail('vinayrajput@gmail.com', data, false);

    if (clientEmail) {
        await sendMail(clientEmail, data, true);
    }

    return NextResponse.json({ success: true, message: 'Form submitted and emails sent.' });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'An internal error occurred.' }, { status: 500 });
  }
}