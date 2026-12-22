const { sendEmail } = require('./emailService');
const { sendSMS } = require('./smsService');

const sendUserNotification = async (user, { subject, message, smsMessage }) => {
  if (!user) {
    console.error('Cannot send notification: registered user was not found.');
    return;
  }

  const deliveries = [
    {
      channel: 'email',
      recipient: user.email,
      send: () => sendEmail({
        email: user.email,
        subject,
        message
      })
    }
  ];

  if (user.phone) {
    deliveries.push({
      channel: 'SMS',
      recipient: user.phone,
      send: () => sendSMS(user.phone, smsMessage)
    });
  } else {
    console.error(`SMS notification skipped for ${user.email}: no registered phone number.`);
  }

  await Promise.all(deliveries.map(async ({ channel, recipient, send }) => {
    try {
      const result = await send();
      if (result && result.success === false) {
        console.error(`${channel} notification failed for ${recipient}:`, result.error);
      }
    } catch (error) {
      console.error(`${channel} notification failed for ${recipient}:`, error);
    }
  }));
};

module.exports = { sendUserNotification };
