// src/utils/logger.js

// --- IMPORTANT ---
// You MUST replace these placeholder values with the
// clientID and clientSecret you received during registration.
const CLIENT_ID = 'YOUR_CLIENT_ID_HERE';
const CLIENT_SECRET = 'YOUR_CLIENT_SECRET_HERE';
// -----------------

const LOG_API_URL = 'http://20.244.56.144/evaluation-service/logs';

/**
 * Sends a log message to the evaluation service.
 * @param {'info' | 'debug' | 'warn' | 'error' | 'fatal'} level The severity level of the log.
 * @param {'component' | 'page' | 'hook' | 'state' | 'style' | 'api' | 'utils'} pkg The part of the frontend application logging the message.
 * @param {string} message The log message.
 */
export const Log = async (level, pkg, message) => {
  // The stack is always 'frontend' for this application
  const stack = 'frontend';

  try {
    const response = await fetch(LOG_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // The API is protected, assuming it uses these headers for auth
        'X-Client-ID': CLIENT_ID,
        'X-Client-Secret': CLIENT_SECRET,
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg, // 'package' is a reserved keyword, but it's what the API expects
        message,
      }),
    });

    if (!response.ok) {
      // Log an error to the console if the logger itself fails
      console.error('Logging API failed with status:', response.status);
      const errorData = await response.json();
      console.error('Logging API error details:', errorData);
    }

    // You can optionally check the response here if needed
    // const data = await response.json();
    // console.log('Log created successfully:', data.logID);

  } catch (error) {
    console.error('Failed to send log to API:', error);
  }
};