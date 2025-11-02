module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID,
    TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN,
    TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER,
  },
  images: {
    domains: ['example.com'], // Replace with your image domains
  },
};