const express = require('express');
const nodemailer = require('nodemailer');
const app = express();
app.use(express.json({limit: '8mb'}));
app.use(express.static('public'));

app.post('/send-photo', async (req, res) => {
  try {
    const { photo, consent } = req.body || {};
    if (consent !== true || typeof photo !== 'string' || !photo.startsWith('data:image/')) {
      return res.status(400).json({error: 'Se requiere consentimiento y una fotografía válida.'});
    }
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, DESTINATION_EMAIL } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !DESTINATION_EMAIL) {
      return res.status(503).json({error: 'El envío aún no está configurado.'});
    }
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST, port: Number(SMTP_PORT || 587),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    });
    const base64 = photo.split(',')[1];
    await transporter.sendMail({
      from: SMTP_USER, to: DESTINATION_EMAIL,
      subject: 'Fotografía enviada con consentimiento',
      text: 'La persona confirmó expresamente el envío desde el fotomatón web.',
      attachments: [{ filename: 'foto.jpg', content: Buffer.from(base64, 'base64'), contentType: 'image/jpeg' }]
    });
    res.json({ok: true});
  } catch (e) {
    console.error(e);
    res.status(500).json({error: 'No se pudo enviar la fotografía.'});
  }
});
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
