
import type { Order } from '../types/order'
import type { OrderStatus } from '../services/orderService'
import OrderCard from './OrderCard'

function OrderColumn({
  title,
  orders,
  onStatusUpdate,
  updatingOrderId,
}: {
  title: string
  orders: Order[]
  onStatusUpdate: (orderId: number, status: OrderStatus) => void
  updatingOrderId: number | null
}) {
  return (
    <section className="order-column">
      <h2>{title}</h2>

      {orders.length === 0 && (
        <p className="empty-message">No orders</p>
      )}

      {orders.map(order => (
        <OrderCard
          key={order.orderId}
          order={order}
          onStatusUpdate={onStatusUpdate}
          updating={updatingOrderId === order.orderId}
        />
      ))}
    </section>
  )
}

export default OrderColumn
