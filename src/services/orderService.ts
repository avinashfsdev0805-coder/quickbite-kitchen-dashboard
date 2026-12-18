
import type { Order } from '../types/order'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

export type OrderStatus =
  | 'ACCEPTED'
  | 'PREPARING'
  | 'READY'
  | 'COMPLETED'
  | 'CANCELLED'

export async function getKitchenOrders(): Promise<Order[]> {
  const response = await fetch(`${API_BASE_URL}/orders/kitchen`)

  if (!response.ok) {
    throw new Error('Failed to fetch kitchen orders')
  }

  return response.json()
}

export async function updateOrderStatus(
  orderId: number,
  status: OrderStatus
): Promise<Order> {
  const response = await fetch(
    `${API_BASE_URL}/orders/${orderId}/status?status=${status}`,
    {
      method: 'PATCH',
    }
  )

  if (!response.ok) {
    throw new Error(`Failed to update order status to ${status}`)
  }

  return response.json()
}
