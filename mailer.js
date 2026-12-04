// ==========================================
// mailer.js - sends the contact form to your inbox (Gmail + Nodemailer)
// ==========================================
const nodemailer = require('nodemailer');

// stops visitors from injecting HTML into the email
function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function sendContactEmail({ name, email, message }) {
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    if (!user || !pass) {
        throw new Error('Email is not set up yet (EMAIL_USER / EMAIL_PASS missing in .env)');
    }

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user, pass },
        // ONLY for testing on a network that intercepts HTTPS (e.g. school Wi-Fi).
        // Never set ALLOW_INSECURE_TLS on the live site.
        tls: process.env.ALLOW_INSECURE_TLS === 'true' ? { rejectUnauthorized: false } : undefined
    });

    await transporter.sendMail({
        from: `"Portfolio Contact" <${user}>`,
        to: process.env.EMAIL_TO || user,          // where you receive the messages
        replyTo: `"${name}" <${email}>`,           // pressing Reply answers the visitor
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<h3>New message from your portfolio</h3>
               <p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}</p>
               <p style="white-space:pre-wrap">${esc(message)}</p>`
    });
}

module.exports = { sendContactEmail };