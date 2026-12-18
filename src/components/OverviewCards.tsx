
import type { Order } from '../types/order'

function OverviewCards({ orders }: { orders: Order[] }) {
  const newOrders = orders.filter(
    order => order.status === 'PLACED'
  )

  const preparingOrders = orders.filter(
    order =>
      order.status === 'ACCEPTED' ||
      order.status === 'PREPARING'
  )

  const readyOrders = orders.filter(
    order => order.status === 'READY'
  )

  return (
    <div className="kitchen-overview">
      <div className="overview-card">
        <span>New Orders</span>
        <h2>{newOrders.length}</h2>
      </div>

      <div className="overview-card">
        <span>Preparing</span>
        <h2>{preparingOrders.length}</h2>
      </div>

      <div className="overview-card">
        <span>Ready</span>
        <h2>{readyOrders.length}</h2>
      </div>
    </div>
  )
}

export default OverviewCards
