const https = require('https');

const sendSMS = (phoneNumber, message) => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_PHONE_NUMBER;

  if (!accountSid || !authToken || !fromNumber) {
    throw new Error('SMS is not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER.');
  }

  const digits = String(phoneNumber || '').replace(/\D/g, '');
  const destination = digits.length === 10
    ? `+91${digits}`
    : digits.length === 12 && digits.startsWith('91')
      ? `+${digits}`
      : null;

  if (!destination) {
    throw new Error('SMS recipient must be a valid 10-digit Indian phone number.');
  }
  if (!message || !message.trim()) {
    throw new Error('SMS message cannot be empty.');
  }

  const body = new URLSearchParams({
    To: destination,
    From: fromNumber,
    Body: message
  }).toString();
  const requestPath = `/2010-04-01/Accounts/${encodeURIComponent(accountSid)}/Messages.json`;

  return new Promise((resolve, reject) => {
    const request = https.request({
      hostname: 'api.twilio.com',
      path: requestPath,
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString('base64')}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(body)
      }
    }, (response) => {
      let responseBody = '';
      response.setEncoding('utf8');
      response.on('data', chunk => { responseBody += chunk; });
      response.on('end', () => {
        if (response.statusCode < 200 || response.statusCode >= 300) {
          reject(new Error(`Twilio SMS request failed (${response.statusCode}): ${responseBody}`));
          return;
        }
        resolve({ success: true, response: responseBody });
      });
    });

    request.setTimeout(15000, () => {
      request.destroy(new Error('Twilio SMS request timed out.'));
    });
    request.on('error', reject);
    request.write(body);
    request.end();
  });
};

module.exports = { sendSMS };
