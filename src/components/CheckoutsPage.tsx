import { useCallback, useEffect, useState } from 'react'
import CheckoutCard from './CheckoutCard'
import type { Checkout } from '../types/checkout'
import {
  getPendingCashCheckouts,
  confirmCashPayment,
} from '../services/checkoutServices'

function CheckoutsPage() {
  const [checkouts, setCheckouts] = useState<Checkout[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [updatingCheckoutId, setUpdatingCheckoutId] =
    useState<number | null>(null)

  const fetchCheckouts = useCallback(async () => {
    try {
      const data = await getPendingCashCheckouts()
      setCheckouts(data)
      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to load pending checkouts.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const initialFetchId = window.setTimeout(() => {
      void fetchCheckouts()
    }, 0)

    const intervalId = window.setInterval(() => {
      void fetchCheckouts()
    }, 5000)

    return () => {
      window.clearTimeout(initialFetchId)
      window.clearInterval(intervalId)
    }
  }, [fetchCheckouts])

  const handleConfirmCash = async (checkoutId: number) => {
    const confirmed = window.confirm(
      `Confirm that cash has been received for Checkout #${checkoutId}?`
    )

    if (!confirmed) return

    try {
      setUpdatingCheckoutId(checkoutId)
      setError('')
      setSuccessMessage('')

      await confirmCashPayment(checkoutId)

      setSuccessMessage(
        `Checkout #${checkoutId}: Cash confirmed and order created successfully.`
      )

      await fetchCheckouts()
    } catch (err) {
      console.error(err)
      setError(
        'Unable to confirm cash payment. Please refresh and try again.'
      )
    } finally {
      setUpdatingCheckoutId(null)
    }
  }

  return (
    <section className="checkouts-page">
      <div className="checkouts-page-header">
        <div>
          <h2>Pending Checkouts</h2>
          <p>Review customer checkouts and confirm cash payments.</p>
        </div>

        <button
          className="refresh-button"
          onClick={() => void fetchCheckouts()}
        >
          Refresh
        </button>
      </div>

      <div className="checkout-summary">
        <div className="overview-card">
          <span>Pending Cash Checkouts</span>
          <h2>{checkouts.length}</h2>
        </div>
      </div>

      {successMessage && (
        <p className="success-message">{successMessage}</p>
      )}

      {error && <p className="error-message">{error}</p>}

      {loading && <p>Loading checkouts...</p>}

      {!loading && !error && checkouts.length === 0 && (
        <p className="empty-message">
          No pending cash checkouts.
        </p>
      )}

      {!loading && checkouts.length > 0 && (
        <div className="checkout-list">
          {checkouts.map(checkout => (
            <CheckoutCard
              key={checkout.checkoutId}
              checkout={checkout}
              onConfirm={handleConfirmCash}
              updating={updatingCheckoutId === checkout.checkoutId}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default CheckoutsPage