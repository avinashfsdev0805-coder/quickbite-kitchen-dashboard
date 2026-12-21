
import type { Checkout } from '../types/checkout'

function CheckoutCard({
  checkout,
  onConfirm,
  updating,
}: {
  checkout: Checkout
  onConfirm: (checkoutId: number) => void
  updating: boolean
}) {
  const formattedDate = new Date(checkout.createdAt).toLocaleString(
    'en-IN',
    {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }
  )

  return (
    <article className="checkout-card">
      <div className="checkout-card-header">
        <h3>Checkout #{checkout.checkoutId}</h3>
        <span>Awaiting Cash</span>
      </div>

      <div className="checkout-customer-details">
        <p>
          <strong>Customer:</strong> {checkout.customerName}
        </p>
        <p>
          <strong>Mobile:</strong> {checkout.mobileNumber}
        </p>
        <p>
          <strong>Checkout Time:</strong> {formattedDate}
        </p>
      </div>

      <div className="checkout-items">
        <h4>Ordered Items</h4>

        {checkout.items.map((item, index) => (
          <div
            className="checkout-item"
            key={`${checkout.checkoutId}-${index}`}
          >
            <span>
              {item.itemName} × {item.quantity}
            </span>

            <span>₹{item.subtotal.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="checkout-total">
        <strong>Total Amount</strong>
        <strong>₹{checkout.totalAmount.toFixed(2)}</strong>
      </div>

      <button
        className="confirm-cash-button"
        disabled={updating}
        onClick={() => onConfirm(checkout.checkoutId)}
      >
        {updating ? 'Confirming...' : 'Confirm Cash Received'}
      </button>
    </article>
  )
}

export default CheckoutCard
