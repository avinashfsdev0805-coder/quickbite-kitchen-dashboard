
import { useState } from 'react'
import './App.css'

import Sidebar, {
  type DashboardSection,
} from './components/Sidebar'

import Header from './components/Header'
import OverviewCards from './components/OverviewCards'
import OrderColumn from './components/OrderColumn'
import CheckoutsPage from './components/CheckoutsPage'
import TVDisplay from './components/TVDisplay'

import useKitchenOrders from './hooks/useKitchenOrders'

function DashboardApp() {
  const [activeSection, setActiveSection] =
    useState<DashboardSection>('KITCHEN_ORDERS')

  const {
    orders,
    loading,
    error,
    updatingOrderId,
    handleStatusUpdate,
  } = useKitchenOrders()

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

  const sectionDetails = {
    CHECKOUTS: {
      title: 'Checkouts',
      description: 'Review checkouts and confirm cash payments',
    },
    KITCHEN_ORDERS: {
      title: 'Kitchen Orders',
      description: 'Manage and track incoming orders',
    },
    TV_DISPLAY: {
      title: 'TV Display',
      description: 'Customer-facing order display',
    },
    REPORTS: {
      title: 'Reports',
      description: 'Restaurant sales and payment reports',
    },
  }

  const currentSection = sectionDetails[activeSection]

  return (
    <div className="kitchen-app">
      <Sidebar
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />

      <main className="kitchen-main">
        <Header
          title={currentSection.title}
          description={currentSection.description}
        />

        <section className="kitchen-content">
          {activeSection === 'CHECKOUTS' && (
            <CheckoutsPage />
          )}

          {activeSection === 'KITCHEN_ORDERS' && (
            <>
              <OverviewCards orders={orders} />

              {loading && <p>Loading orders...</p>}

              {!loading && error && (
                <p className="error-message">{error}</p>
              )}

              {!loading && !error && (
                <div className="kitchen-order-columns">
                  <OrderColumn
                    title="New Orders"
                    orders={newOrders}
                    onStatusUpdate={handleStatusUpdate}
                    updatingOrderId={updatingOrderId}
                  />

                  <OrderColumn
                    title="Preparing"
                    orders={preparingOrders}
                    onStatusUpdate={handleStatusUpdate}
                    updatingOrderId={updatingOrderId}
                  />

                  <OrderColumn
                    title="Ready"
                    orders={readyOrders}
                    onStatusUpdate={handleStatusUpdate}
                    updatingOrderId={updatingOrderId}
                  />
                </div>
              )}
            </>
          )}

          {activeSection === 'TV_DISPLAY' && (
            <TVDisplay />
          )}

          {activeSection === 'REPORTS' && (
            <div className="upcoming-section">
              <h2>Restaurant Reports</h2>
              <p>
                Sales reports and cash/UPI reconciliation
                will be implemented here.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

function App() {
  if (window.location.pathname === '/display') {
    return <TVDisplay standalone />
  }

  return <DashboardApp />
}

export default App
