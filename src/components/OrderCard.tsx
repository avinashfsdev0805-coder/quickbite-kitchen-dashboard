
import type { Order } from '../types/order'
import type { OrderStatus } from '../services/orderService'

function getElapsedTime(createdAt: string): string {
  const orderTime = new Date(createdAt).getTime()
  const currentTime = Date.now()

  const elapsedSeconds = Math.max(
    0,
    Math.floor((currentTime - orderTime) / 1000)
  )

  const minutes = Math.floor(elapsedSeconds / 60)
  const seconds = elapsedSeconds % 60

  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60

    return `${hours}h ${remainingMinutes}m`
  }

  return `${minutes}m ${seconds}s`
}

function OrderCard({
  order,
  onStatusUpdate,
  updating,
}: {
  order: Order
  onStatusUpdate: (orderId: number, status: OrderStatus) => void
  updating: boolean
}) {
  return (
    <article className="order-card">
      <div className="order-card-header">
        <h3>Order #{order.orderId}</h3>
        <span>{order.status}</span>
      </div>

      <div className="order-customer-details">
        <p>
          <strong>Customer:</strong> {order.customerName}
        </p>

        <p>
          <strong>Mobile:</strong> {order.mobileNumber}
        </p>

        <p>
          <strong>Placed at:</strong>{' '}
          {new Date(order.createdAt).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>

        <p className="order-timer">
          <strong>Elapsed:</strong> {getElapsedTime(order.createdAt)}
        </p>
      </div>

      <div className="order-items">
        {order.items.map((item, index) => (
          <p key={`${order.orderId}-${index}`}>
            {item.itemName} × {item.quantity}
          </p>
        ))}
      </div>

      <strong>₹{order.totalAmount.toFixed(2)}</strong>

      <div className="order-actions">
        {order.status === 'PLACED' && (
          <>
            <button
              disabled={updating}
              onClick={() => onStatusUpdate(order.orderId, 'ACCEPTED')}
            >
              Accept
            </button>

            <button
              className="cancel-button"
              disabled={updating}
              onClick={() => onStatusUpdate(order.orderId, 'CANCELLED')}
            >
              Cancel
            </button>
          </>
        )}

        {order.status === 'ACCEPTED' && (
          <button
            disabled={updating}
            onClick={() => onStatusUpdate(order.orderId, 'PREPARING')}
          >
            Start Preparing
          </button>
        )}

        {order.status === 'PREPARING' && (
          <button
            disabled={updating}
            onClick={() => onStatusUpdate(order.orderId, 'READY')}
          >
            Mark Ready
          </button>
        )}

        {order.status === 'READY' && (
          <button
            disabled={updating}
            onClick={() => onStatusUpdate(order.orderId, 'COMPLETED')}
          >
            Mark Completed
          </button>
        )}

        {updating && <span>Updating...</span>}
      </div>
    </article>
  )
}

export default OrderCard
