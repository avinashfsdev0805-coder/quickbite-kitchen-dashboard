export interface OrderItem {
  itemId: number
  itemName: string
  price: number
  quantity: number
  subtotal: number
}

export interface Order {
  orderId: number
  customerName: string
  mobileNumber: string
  totalAmount: number
  status: string
  createdAt: string
  items: OrderItem[]
}