
export interface CheckoutItem {
  itemName: string
  price: number
  quantity: number
  subtotal: number
}

export interface Checkout {
  checkoutId: number
  createdAt: string
  customerName: string
  mobileNumber: string
  items: CheckoutItem[]
  totalAmount: number
}
