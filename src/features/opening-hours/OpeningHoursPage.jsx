import OpeningHoursForm from './OpeningHoursForm.jsx'
import SoldOutManager from './SoldOutManager.jsx'
import { useOpeningHours } from './useOpeningHours.js'

import { useAuth } from '../../hooks/useAuth.js'
import { useSubscription } from '../../hooks/useSubscription.js'
import { subscribeToMyVendor } from '../../services/vendors.js'

import './openingHours.css'

function OpeningHoursPage() {

  const { user } = useAuth()

  const {
    data: myVendor,
    loading: vendorLoading,
    error: vendorError
  } = useSubscription(subscribeToMyVendor, [
    user?.uid
  ])

  // Temporary debugging
  console.log('MANAGE SHOP - User UID:', user?.uid)
  console.log('MANAGE SHOP - Vendor:', myVendor)
  console.log('MANAGE SHOP - Loading:', vendorLoading)
  console.log('MANAGE SHOP - Error:', vendorError)

  if (vendorLoading) {
    return <p>Loading your assigned shop...</p>
  }

  if (vendorError) {
    return (
      <p className="oh-error">
        Could not load your assigned shop: {String(vendorError)}
      </p>
    )
  }

  if (!myVendor?.id) {
    return (
      <p className="oh-error">
        No shop has been assigned to your account.
      </p>
    )
  }

  return (
    <ShopManagement
      key={myVendor.id}
      vendorId={myVendor.id}
    />
  )
}

function ShopManagement({ vendorId }) {

  const {
    vendor,
    menu,
    loading,
    error
  } = useOpeningHours(vendorId)

  if (loading) {
    return <p>Loading your shop...</p>
  }

  if (error) {
    return (
      <p className="oh-error">
        Could not load shop: {String(error)}
      </p>
    )
  }

  if (!vendor) {
    return <p>Shop not found.</p>
  }

  const soldOutCount = menu.filter(
    (item) => item.soldOut === true
  ).length

  const availableCount = menu.filter(
    (item) =>
      item.soldOut !== true &&
      item.available !== false
  ).length

  return (
    <div className="oh-page">

      <div className="oh-header">
        <h1>Manage Your Shop</h1>
        <h2>{vendor.name}</h2>
        <p>{vendor.location}</p>
      </div>

      <div className="oh-summary">

        <div className="oh-summary-card">
          <span>Total Menu Items</span>
          <strong>{menu.length}</strong>
        </div>

        <div className="oh-summary-card">
          <span>Available</span>
          <strong>{availableCount}</strong>
        </div>

        <div className="oh-summary-card">
          <span>Sold Out</span>
          <strong>{soldOutCount}</strong>
        </div>

      </div>

      <OpeningHoursForm
        key={`hours-${vendor.id}`}
        vendor={vendor}
      />

      <SoldOutManager
        key={`menu-${vendor.id}`}
        vendorId={vendor.id}
        menu={menu}
      />

    </div>
  )
}

export default OpeningHoursPage