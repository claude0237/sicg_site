const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // dossier contenant index.html, styles.css, script.js, images/

// Configurer ton transporteur SMTP (exemple Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,      // mettre ta variable d'env SMTP_USER = ton.email@gmail.com
    pass: process.env.SMTP_PASSWORD   // variable SMTP_PASSWORD = mot de passe application ou mot de passe SMTP
  }
});

app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  if(!name || !email || !message) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }

  const mailOptions = {
    from: `"${name}" <${email}>`,
    to: process.env.RECEIVER_EMAIL || 'contact@sicg-cameroun.com',
    subject: 'Nouveau message depuis le site SICG Cameroun',
    text: `Nom: ${name}\nEmail: ${email}\nMessage:\n${message}`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if(error) {
      console.error(error);
      return res.status(500).json({ error: 'Erreur lors de l’envoi du mail' });
    }
    res.json({ message: 'Message envoyé avec succès !' });
  });
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
