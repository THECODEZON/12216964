// logging.js
// Reusable logging middleware for the URL Shortener app

/**
 * Log significant events to the test server.
 * @param {string} stack - 'frontend' or 'backend'
 * @param {string} level - 'info', 'warn', 'error', 'fatal', etc.
 * @param {string} pkg - Logical package/module name
 * @param {string} message - Descriptive log message
 */
export async function Log(stack, level, pkg, message) {
  try {
    await fetch("/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stack, level, package: pkg, message }),
    });
  } catch (err) {
    // Do not use console.log; fail silently or handle as needed
  }
} 