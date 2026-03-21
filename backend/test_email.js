require('dotenv').config();
const sendEmail = require('./utils/emailService');

sendEmail({
  to: process.env.BREVO_SENDER_EMAIL, 
  subject: 'Test Email From Brevo',
  text: 'Hello from Node!',
  html: '<h1>Hello</h1>'
}).then(() => console.log('Finished script')).catch(console.error);
