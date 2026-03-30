const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // مهم for form data
app.use(express.static('public'));

// Email transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "renctestudent@gmail.com",
    pass: "qvkutajqvkfrmjkf"
  }
});

// FORM ROUTE (must come BEFORE 404)
app.post('/send', async (req, res) => {
  const { fullName, email, message } = req.body;

  try {
    await transporter.sendMail({
      from: "renctestudent@gmail.com",
      to: "desmond@lorenzini.com",
      subject: "New Form Submission",
      text: `Name: ${fullName}\nEmail: ${email}\nMessage: ${message}`
    });

    res.send("Email sent!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error sending email");
  }
});

// ✅ Example API route
app.get('/api/time', (req, res) => {
  res.json({ time: new Date() });
});

// ❗ 404 handler (ALWAYS LAST)
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public/404.html'));
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});