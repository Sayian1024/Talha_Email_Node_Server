// // src/controllers/emailController.js
// const { sendMail } = require('../services/mailService');

// async function sendEmail(req, res) {
//   try {
//     const data = req.body;

//     // Common fields
//     const userEmail = data.email;
//     const userName = data.fullName || data.name || "Website Visitor";

//     // Prepare company email body
//     let companySubject = "📝 New Contact Submission - BizTack Website";
//     let companyHtml = `
//       <h2>New Form Submission</h2>
//       <p><b>Full Name:</b> ${data.fullName || data.name || ''}</p>
//       <p><b>Email:</b> ${data.email || ''}</p>
//       <p><b>Phone:</b> ${data.phone || ''}</p>
//       ${data.specialty ? `<p><b>Specialty:</b> ${data.specialty}</p>` : ''}
//       ${data.providers ? `<p><b>Providers:</b> ${data.providers}</p>` : ''}
//       ${data.practiceName ? `<p><b>Practice Name:</b> ${data.practiceName}</p>` : ''}
//       ${data.ehr ? `<p><b>EHR:</b> ${data.ehr}</p>` : ''}
//       ${data.message ? `<p><b>Message:</b><br>${data.message}</p>` : ''}
//       <p>--<br><i>Submitted from BizTackCareResolution.com</i></p>
//     `;

//     // Send to your company inbox
//     await sendMail({
//       to: process.env.CONTACT_RECEIVER, // your main inbox
//       subject: companySubject,
//       html: companyHtml,
//     });

//     // Send confirmation to user
//     const userSubject = `Thank You, ${userName}! - BizTack Care Resolution`;
//     const userHtml = `
//       <div style="font-family: Arial, sans-serif; color: #333;">
//         <h3 style="color: #0077B6;">Thank you for contacting BizTack Care Resolution!</h3>
//         <p>Dear ${userName},</p>
//         <p>We’ve received your message and our team will reach out to you shortly to discuss your MIPS needs.</p>
//         <p>Best Regards,<br><b>BizTack Care Resolution Team</b></p>
//         <hr>
//         <small>This is an automated confirmation email. Please do not reply directly.</small>
//       </div>
//     `;

//     await sendMail({
//       to: userEmail,
//       subject: userSubject,
//       html: userHtml,
//     });

//     res.status(200).json({ message: 'Emails sent successfully' });
//   } catch (err) {
//     console.error('❌ Error sending email:', err);
//     res.status(500).json({ error: 'Failed to send email' });
//   }
// }

// module.exports = { sendEmail };


const { sendMail } = require('../services/mailService');

async function sendEmail(req, res) {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Send to your personal inbox
    const companyHtml = `
      <h2>New Personal Contact Submission</h2>
      <p><b>Name:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Subject:</b> ${subject}</p>
      <p><b>Message:</b><br>${message}</p>
      <p>--<br><i>Submitted from your personal contact form</i></p>
    `;

    await sendMail({
      to: process.env.CONTACT_RECEIVER, // your personal inbox
      subject: `📩 New Contact: ${subject}`,
      html: companyHtml,
    });

    // Send confirmation to user
    const userHtml = `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h3>Thank you for reaching out, ${name}!</h3>
        <p>We’ve received your message and will get back to you soon.</p>
        <p>Best regards,<br><b>Your Name / Your Team</b></p>
        <hr>
        <small>This is an automated confirmation email. Please do not reply to this message.</small>
      </div>
    `;

    await sendMail({
      to: email,
      subject: `Thanks for your message, ${name}!`,
      html: userHtml,
    });

    res.status(200).json({ message: 'Emails sent successfully' });
  } catch (err) {
    console.error('❌ Error sending email:', err);
    res.status(500).json({ error: 'Failed to send email' });
  }
}

module.exports = { sendEmail };
