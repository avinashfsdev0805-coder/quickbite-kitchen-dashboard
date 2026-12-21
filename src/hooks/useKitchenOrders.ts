import { useCallback, useEffect, useRef, useState } from 'react'

import {
  getKitchenOrders,
  updateOrderStatus,
} from '../services/orderService'

import type { OrderStatus } from '../services/orderService'
import type { Order } from '../types/order'

function playNewOrderSound() {
  try {
    const audioContext = new window.AudioContext()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(
      880,
      audioContext.currentTime
    )

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.5
    )

    oscillator.start()
    oscillator.stop(audioContext.currentTime + 0.5)

    oscillator.onended = () => {
      void audioContext.close()
    }
  } catch (error) {
    console.error('Unable to play notification sound:', error)
  }
}

function useKitchenOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingOrderId, setUpdatingOrderId] = useState<number | null>(null)

  const knownOrderIds = useRef<Set<number> | null>(null)

  const fetchOrders = useCallback(async () => {
    try {
      const data = await getKitchenOrders()

      if (knownOrderIds.current === null) {
        knownOrderIds.current = new Set(
          data.map(order => order.orderId)
        )
      } else {
        const newOrders = data.filter(
          order => !knownOrderIds.current!.has(order.orderId)
        )

        if (newOrders.length > 0) {
          playNewOrderSound()

          newOrders.forEach(order => {
            knownOrderIds.current!.add(order.orderId)
          })
        }
      }

      setOrders(data)
      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to load kitchen orders.')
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

  const handleStatusUpdate = async (
    orderId: number,
    status: OrderStatus
  ) => {
    try {
      setUpdatingOrderId(orderId)
      setError('')

      await updateOrderStatus(orderId, status)

      // Fetch the latest list so completed and cancelled
      // orders disappear from the kitchen dashboard.
      await fetchOrders()
    } catch (err) {
      console.error(err)
      setError('Unable to update order status. Please try again.')
    } finally {
      setUpdatingOrderId(null)
    }
  }

  return {
    orders,
    loading,
    error,
    updatingOrderId,
    handleStatusUpdate,
  }
}

export default useKitchenOrders