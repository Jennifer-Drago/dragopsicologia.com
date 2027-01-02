import { sendMail } from '../utils/sendMail';
import { validateCaptcha } from '../utils/validateCaptcha';

export default defineEventHandler(async (event) => {
  try {
    // console.log('Handler started');

    const body = await readFormData(event);
    // console.log('Form data read:', body);

    // FormData to JSON
    const {
      name: rawName,
      email: rawEmail,
      reason,
      message: rawMessage,
      privacy,
      'cf-turnstile-response': turnstileToken,
    } = Object.fromEntries(body);

    const name = rawName?.toString().trim() ?? '';
    const email = rawEmail?.toString().trim() ?? '';
    const message = rawMessage?.toString() ?? '';

    if (
      !name ||
      name.length > 256 ||
      !email ||
      email.length > 256 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message.trim() ||
      message.length > 5000 ||
      privacy?.toString() !== 'on'
    ) {
      return new Response('Invalid Form', { status: 400 });
    }

    const token = turnstileToken?.toString() ?? '';

    // Validate the token by calling the "/siteverify" API endpoint.
    const { validationApiResponse } = await validateCaptcha(event, token);

    // If the token is invalid, return a 422 status code
    if (
      !('success' in validationApiResponse) ||
      validationApiResponse.success !== true
    ) {
      console.log('Validation failed');
      return new Response('Validation Error', {
        status: 422,
        statusText: JSON.stringify(validationApiResponse),
      });
    }

    // If the token is valid, send the email
    const mail = {
      name,
      email,
      reason: reason?.toString() ?? '',
      message,
    };

    try {
      await sendMail({
        mail,
        event,
      });
    } catch (error) {
      // Log the error and return a 500 status code
      console.error('SendMail error:', error);

      return new Response('Internal Server Error', { status: 500 });
    }

    return new Response('Email sent', { status: 200 });
  } catch (error) {
    console.error('Handler error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
});
