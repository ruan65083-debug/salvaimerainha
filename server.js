const express = require('express');
const fetch = require('node-fetch');
require('dotenv').config();

const app = express();
app.use(express.json());

const MAGOFY_API_URL = process.env.MAGOFY_API_URL || 'https://api.magofy.example';
const MAGOFY_API_KEY = process.env.MAGOFY_API_KEY || 'sk_test_xxx';
const PORT = process.env.PORT || 3000;

const PUBLIC_KEY = process.env.PUBLIC_KEY || 'YOUR_PUBLIC_KEY';
const SECRET_KEY = process.env.SECRET_KEY || 'YOUR_SECRET_KEY';
const BLACKCAT_API_URL = 'https://api.blackcatpagamentos.com/v1/transactions';

// Create a Black Cat PIX transaction and return the PIX data to the client
app.post('/create-pix', async (req, res) => {
  const { amount } = req.body;
  // amount should be sent in cents (e.g. R$4.90 => 490) by client or use default
  const payload = {
    amount: amount || 100,
    paymentMethod: 'pix',
    // Add other fields as needed
  };

  try {
    const response = await fetch(BLACKCAT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + Buffer.from(PUBLIC_KEY + ':' + SECRET_KEY).toString('base64')
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const text = await response.text();
      console.error('Black Cat error', response.status, text);
      return res.status(502).json({ error: 'blackcat_error', detail: text });
    }

    const data = await response.json();
    // Return the PIX data
    return res.json({ pix_data: data, raw: data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server_error' });
  }
});

// Webhook receiver (example) - Black Cat will POST payment events here
app.post('/webhook', express.raw({ type: '*/*' }), (req, res) => {
  // If Black Cat provides a signature header, validate it here using SECRET_KEY or another
  console.log('Black Cat Webhook received:', req.headers, req.body.toString());
  // TODO: verify signature and process event (e.g., payment.success -> mark order delivered)
  res.status(200).send('ok');
});

app.listen(PORT, () => console.log(`Black Cat PIX demo server listening on port ${PORT}`));
