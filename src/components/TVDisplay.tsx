import { useCallback, useEffect, useRef, useState } from 'react'
import { getKitchenOrders } from '../services/orderService'
import type { Order } from '../types/order'

function TVDisplay({ standalone = false }: { standalone?: boolean }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const displayRef = useRef<HTMLDivElement>(null)

  const fetchOrders = useCallback(async () => {
    try {
      const data = await getKitchenOrders()

      setOrders(
        data.filter(order =>
          ['ACCEPTED', 'PREPARING', 'READY'].includes(order.status)
        )
      )

      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to load orders. Please check the connection.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const initialFetchId = window.setTimeout(() => {
      void fetchOrders()
    }, 0)

    const intervalId = window.setInterval(() => {
      void fetchOrders()
    }, 5000)

    return () => {
      window.clearTimeout(initialFetchId)
      window.clearInterval(intervalId)
    }
  }, [fetchOrders])

  const preparingOrders = orders.filter(
    order =>
      order.status === 'ACCEPTED' ||
      order.status === 'PREPARING'
  )

  const readyOrders = orders.filter(
    order => order.status === 'READY'
  )

  const toggleFullScreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await displayRef.current?.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch (err) {
      console.error('Unable to toggle fullscreen:', err)
    }
  }

  return (
    <div
      className={`tv-display ${standalone ? 'tv-display-standalone' : ''}`}
      ref={displayRef}
    >
      <header className="tv-display-header">
        <div>
          <h1>QuickBite</h1>
          <p>Order Status Display</p>
        </div>

        <button
          className="tv-fullscreen-button"
          onClick={() => void toggleFullScreen()}
        >
          Full Screen
        </button>
      </header>

      {error && <p className="tv-error">{error}</p>}

      {loading ? (
        <p className="tv-loading">Loading orders...</p>
      ) : (
        <div className="tv-display-content">
          <section className="tv-order-section">
            <div className="tv-section-heading preparing-heading">
              <h2>Preparing</h2>
              <span>{preparingOrders.length}</span>
            </div>

            <div className="tv-order-grid">
              {preparingOrders.map(order => (
                <article
                  className="tv-order-card preparing-card"
                  key={order.orderId}
                >
                  <h3>#{order.orderId}</h3>

                  <p className="tv-status-label">
                    {order.status === 'ACCEPTED'
                      ? 'ACCEPTED'
                      : 'PREPARING'}
                  </p>

                  <div className="tv-order-items">
                    {order.items.map((item, index) => (
                      <p key={`${order.orderId}-${index}`}>
                        {item.itemName} × {item.quantity}
                      </p>
                    ))}
                  </div>
                </article>
              ))}

              {preparingOrders.length === 0 && (
                <p className="tv-empty-message">
                  No orders being prepared
                </p>
              )}
            </div>
          </section>

          <section className="tv-order-section">
            <div className="tv-section-heading ready-heading">
              <h2>Ready for Pickup</h2>
              <span>{readyOrders.length}</span>
            </div>

            <div className="tv-order-grid">
              {readyOrders.map(order => (
                <article
                  className="tv-order-card ready-card"
                  key={order.orderId}
                >
                  <h3>#{order.orderId}</h3>

                  <p className="tv-status-label">
                    READY FOR PICKUP
                  </p>

                  <div className="tv-order-items">
                    {order.items.map((item, index) => (
                      <p key={`${order.orderId}-${index}`}>
                        {item.itemName} × {item.quantity}
                      </p>
                    ))}
                  </div>
                </article>
              ))}

              {readyOrders.length === 0 && (
                <p className="tv-empty-message">
                  No orders ready for pickup
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default TVDisplay