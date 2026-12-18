
import type { Checkout } from '../types/checkout'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

export async function getPendingCashCheckouts(): Promise<Checkout[]> {
  const response = await fetch(`${API_BASE_URL}/checkouts/pending-cash`)

  if (!response.ok) {
    throw new Error('Failed to fetch pending checkouts')
  }

  return response.json()
}

export async function confirmCashPayment(
  checkoutId: number
): Promise<void> {
  const response = await fetch(
    `${API_BASE_URL}/payment-confirmations/cash?checkoutId=${checkoutId}`,
    {
      method: 'POST',
    }
  )

  if (!response.ok) {
    throw new Error('Failed to confirm cash payment')
  }
}
