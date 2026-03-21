fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Test', email: 'test500@example.com', password: 'password', role: 'student' })
}).then(res => res.json()).then(console.log).catch(console.error);
