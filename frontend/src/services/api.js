// Talks to the Spring Boot backend.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

/**
 * Sends the contact form to POST /api/contact.
 * Returns { ok, message, errors } so the form can show what happened.
 */
export async function sendContactMessage(form) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    let data = {}
    try {
      data = await response.json()
    } catch {
      // The server did not send JSON; fall back to a generic message below.
    }
    if (response.ok) {
      return { ok: true, message: data.message || 'Message sent.', errors: {} }
    }
    return {
      ok: false,
      message: data.message || 'Could not send your message. Please try again.',
      errors: data.errors || {},
    }
  } catch {
    return {
      ok: false,
      message: 'Cannot reach the server. Check that the backend is running, or email me directly.',
      errors: {},
    }
  }
}
