// server.js — Anirudh's Portfolio Backend (Node.js + Nodemailer)
// Run: node server.js  |  Requires: npm install express nodemailer cors dotenv

require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

// Serve the portfolio HTML
app.use(express.static(path.join(__dirname, '.')));

// ==========================
//  Nodemailer Transporter
// ==========================
// Using Gmail — enable "App Password" in your Google account
// (Google Account > Security > 2-Step Verification > App passwords)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,   // e.g. anirudhtanil85@gmail.com
    pass: process.env.EMAIL_PASS,   // Your Gmail App Password (16 chars)
  },
});

// ==========================
//  POST /api/contact
// ==========================
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  // Email to YOU (notification)
  const mailToSelf = {
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: email,
    subject: `[Portfolio] ${subject || 'New message'} — from ${name}`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #080c10; color: #e8edf2; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #00d4ff20, #7c3aed20); padding: 32px; border-bottom: 1px solid #ffffff11;">
          <h2 style="margin: 0; color: #00d4ff; font-size: 1.4rem;">📬 New Portfolio Message</h2>
        </div>
        <div style="padding: 32px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #8b97a6; font-size: 0.85rem; width: 100px;">Name</td>
              <td style="padding: 10px 0; font-weight: 600;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #8b97a6; font-size: 0.85rem;">Email</td>
              <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #00d4ff;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #8b97a6; font-size: 0.85rem;">Subject</td>
              <td style="padding: 10px 0;">${subject || 'N/A'}</td>
            </tr>
          </table>
          <div style="margin-top: 24px; padding: 20px; background: #0d1117; border-radius: 8px; border-left: 3px solid #00d4ff;">
            <p style="margin: 0; line-height: 1.7; color: #e8edf2;">${message.replace(/\n/g, '<br>')}</p>
          </div>
          <p style="margin-top: 20px; font-size: 0.8rem; color: #5a6472;">Sent from your portfolio contact form</p>
        </div>
      </div>
    `,
  };

  // Auto-reply to sender
  const autoReply = {
    from: `"Anirudh T Anil" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: `Thanks for reaching out, ${name}! 👋`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #080c10; color: #e8edf2; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #00d4ff, #7c3aed); padding: 32px;">
          <h1 style="margin: 0; color: #fff; font-size: 1.5rem;">Hey ${name}! 👋</h1>
        </div>
        <div style="padding: 32px;">
          <p style="color: #e8edf2; line-height: 1.75; font-size: 1rem;">
            Thanks for getting in touch through my portfolio! I've received your message and will get back to you within <strong style="color: #00d4ff;">24–48 hours</strong>.
          </p>
          <p style="color: #8b97a6; line-height: 1.75;">
            In the meantime, feel free to check out my GitHub at 
            <a href="https://github.com/ANIRUDH7884" style="color: #00d4ff;">github.com/ANIRUDH7884</a>.
          </p>
          <div style="margin: 28px 0; padding: 20px; background: #0d1117; border-radius: 8px;">
            <p style="margin: 0; font-size: 0.85rem; color: #5a6472; font-family: monospace;">Your message:</p>
            <p style="margin: 8px 0 0; color: #8b97a6; font-style: italic;">"${message.substring(0, 150)}${message.length > 150 ? '...' : ''}"</p>
          </div>
          <p style="color: #e8edf2; margin: 0;">Best,<br><strong style="color: #00d4ff;">Anirudh T Anil</strong><br><span style="font-size:0.85rem;color:#5a6472">Full Stack MERN Developer</span></p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailToSelf);
    await transporter.sendMail(autoReply);
    res.json({ success: true, message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Nodemailer error:', error);
    res.status(500).json({ error: 'Failed to send email.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════╗
  ║  Anirudh Portfolio Server Running   ║
  ║  http://localhost:${PORT}              ║
  ╚══════════════════════════════════════╝
  `);
});
