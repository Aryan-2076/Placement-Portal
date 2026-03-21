const sendEmail = async ({ to, subject, text, html }) => {
  try {
    if (!process.env.BREVO_API_KEY) {
      console.warn('BREVO_API_KEY not found in .env. Skipping email dispatch.');
      return;
    }

    const payload = {
      sender: { 
        name: 'Smart Placement Portal', 
        email: process.env.BREVO_SENDER_EMAIL || 'no-reply@yourdomain.com'
      },
      to: [{ email: to }],
      subject: subject,
      htmlContent: html || `<p>${text}</p>`,
      textContent: text
    };

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'api-key': process.env.BREVO_API_KEY
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`Brevo API Error: ${JSON.stringify(data)}`);
    }

    console.log(`Email sent successfully via Brevo REST to ${to}. Message ID: ${data.messageId}`);
  } catch (error) {
    console.error('Error sending email via Brevo REST:', error.message || error);
  }
};

module.exports = sendEmail;
