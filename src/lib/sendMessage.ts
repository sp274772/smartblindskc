export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

/** Emails a customer's message to us. Throws an error with customer-friendly text if it was not sent. */
export async function sendMessage(message: ContactMessage): Promise<void> {
  let response: Response;
  try {
    response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    });
  } catch {
    throw new Error('Failed to connect to the server. Please check your connection.');
  }

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error || 'We could not send your message. Please call us at 913-207-8875.');
  }
}
