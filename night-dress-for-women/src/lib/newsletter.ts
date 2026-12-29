export type SubscribeResult = 'subscribed' | 'not-connected' | 'failed'

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())

/**
 * Sends the address to the configured email service. Without one it says so,
 * and never reports a subscription that did not happen.
 */
export async function subscribe(
  email: string,
  endpoint: string | undefined = import.meta.env?.VITE_NEWSLETTER_ENDPOINT,
): Promise<SubscribeResult> {
  if (!endpoint) return 'not-connected'
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim() }),
    })
    return response.ok ? 'subscribed' : 'failed'
  } catch {
    return 'failed'
  }
}
