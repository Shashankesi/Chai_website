import React, { useState } from 'react'
import './Checkout.css'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaCheck, FaBox, FaTruck, FaCreditCard, FaCheckCircle } from 'react-icons/fa'

const Checkout = ({ items, total, onClose, onComplete }) => {
  const [step, setStep] = useState('cart')
  const [shippingData, setShippingData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
  })
  const [paymentData, setPaymentData] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })
  const [orderPlaced, setOrderPlaced] = useState(false)

  const steps = [
    { id: 'cart', label: 'Cart', icon: <FaBox /> },
    { id: 'shipping', label: 'Shipping', icon: <FaTruck /> },
    { id: 'payment', label: 'Payment', icon: <FaCreditCard /> },
    { id: 'confirmation', label: 'Confirmation', icon: <FaCheckCircle /> },
  ]

  const handleShippingChange = (e) => {
    const { name, value } = e.target
    setShippingData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePaymentChange = (e) => {
    let { name, value } = e.target
    
    if (name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()
    }
    if (name === 'expiry') {
      value = value.replace(/\D/g, '').replace(/(\d{2})(\d{2})/, '$1/$2')
    }
    if (name === 'cvv') {
      value = value.replace(/\D/g, '').slice(0, 3)
    }

    setPaymentData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePlaceOrder = () => {
    setOrderPlaced(true)
    setTimeout(() => {
      onComplete()
    }, 3000)
  }

  const stepVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } },
  }

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  }

  return (
    <AnimatePresence>
      <motion.div
        className="checkout-backdrop"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      >
        <motion.div
          className="checkout-modal"
          variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
            exit: { opacity: 0, scale: 0.95 },
          }}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="checkout-header">
            <h2>Checkout</h2>
            <motion.button
              className="checkout-close"
              onClick={onClose}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTimes />
            </motion.button>
          </div>

          {/* Steps */}
          <div className="checkout-steps">
            {steps.map((s, index) => (
              <motion.div
                key={s.id}
                className={`step ${step === s.id ? 'active' : ''} ${
                  steps.findIndex(st => st.id === step) > index ? 'completed' : ''
                }`}
                whileHover={{ scale: 1.05 }}
              >
                <div className="step-icon">
                  {steps.findIndex(st => st.id === step) > index ? <FaCheck /> : s.icon}
                </div>
                <span className="step-label">{s.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Content */}
          <div className="checkout-content">
            <AnimatePresence mode="wait">
              {step === 'cart' && (
                <motion.div
                  key="cart"
                  className="step-content"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <h3>Order Summary</h3>
                  <div className="order-items">
                    {items.map(item => (
                      <div key={item.id} className="order-item">
                        <div className="item-info">
                          <span className="item-name">{item.name}</span>
                          <span className="item-qty">×{item.quantity}</span>
                        </div>
                        <span className="item-price">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="order-total">
                    <span>Total Amount:</span>
                    <span className="total-value">₹{total}</span>
                  </div>
                  <div className="order-summary-extra">
                    <p>✓ Free delivery on all orders</p>
                    <p>✓ Fresh & authentic chai</p>
                    <p>✓ 100% satisfaction guaranteed</p>
                  </div>
                </motion.div>
              )}

              {step === 'shipping' && (
                <motion.div
                  key="shipping"
                  className="step-content"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <h3>Shipping Address</h3>
                  <form className="shipping-form">
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Full Name"
                      value={shippingData.fullName}
                      onChange={handleShippingChange}
                      required
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={shippingData.email}
                      onChange={handleShippingChange}
                      required
                    />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number"
                      value={shippingData.phone}
                      onChange={handleShippingChange}
                      required
                    />
                    <input
                      type="text"
                      name="address"
                      placeholder="Street Address"
                      value={shippingData.address}
                      onChange={handleShippingChange}
                      required
                    />
                    <div className="form-row">
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={shippingData.city}
                        onChange={handleShippingChange}
                        required
                      />
                      <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={shippingData.state}
                        onChange={handleShippingChange}
                        required
                      />
                      <input
                        type="text"
                        name="zipCode"
                        placeholder="ZIP Code"
                        value={shippingData.zipCode}
                        onChange={handleShippingChange}
                        required
                      />
                    </div>
                  </form>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div
                  key="payment"
                  className="step-content"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  <h3>Payment Details</h3>
                  <form className="payment-form">
                    <input
                      type="text"
                      name="cardName"
                      placeholder="Cardholder Name"
                      value={paymentData.cardName}
                      onChange={handlePaymentChange}
                      required
                    />
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="Card Number"
                      maxLength="19"
                      value={paymentData.cardNumber}
                      onChange={handlePaymentChange}
                      required
                    />
                    <div className="form-row">
                      <input
                        type="text"
                        name="expiry"
                        placeholder="MM/YY"
                        maxLength="5"
                        value={paymentData.expiry}
                        onChange={handlePaymentChange}
                        required
                      />
                      <input
                        type="text"
                        name="cvv"
                        placeholder="CVV"
                        maxLength="3"
                        value={paymentData.cvv}
                        onChange={handlePaymentChange}
                        required
                      />
                    </div>
                    <p className="payment-notice">💳 Demo Mode - Use test card</p>
                  </form>
                </motion.div>
              )}

              {step === 'confirmation' && (
                <motion.div
                  key="confirmation"
                  className="step-content confirmation"
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {orderPlaced ? (
                    <motion.div
                      className="order-success"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                      <div className="success-icon">✓</div>
                      <h3>Order Placed Successfully!</h3>
                      <p>Your chai order has been confirmed.</p>
                      <div className="order-details">
                        <p><strong>Order ID:</strong> #CHI{Math.random().toString().slice(2, 8).toUpperCase()}</p>
                        <p><strong>Total Amount:</strong> ₹{total}</p>
                        <p><strong>Delivery Time:</strong> 3-5 Business Days</p>
                      </div>
                      <p className="confirmation-msg">Thank you for choosing चाय! ☕</p>
                    </motion.div>
                  ) : (
                    <div className="review-section">
                      <h4>Review Your Order</h4>
                      <div className="review-items">
                        <p><strong>Name:</strong> {shippingData.fullName}</p>
                        <p><strong>Address:</strong> {shippingData.address}, {shippingData.city}</p>
                        <p><strong>Total Amount:</strong> ₹{total}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Actions */}
          {!orderPlaced && (
            <div className="checkout-footer">
              {step !== 'cart' && (
                <motion.button
                  className="btn btn-ghost"
                  onClick={() => {
                    const currentIndex = steps.findIndex(s => s.id === step)
                    setStep(steps[currentIndex - 1].id)
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ← Previous
                </motion.button>
              )}

              {step === 'payment' && (
                <motion.button
                  className="btn btn-primary"
                  onClick={() => setStep('confirmation')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Review Order
                </motion.button>
              )}

              {step !== 'confirmation' && (
                <motion.button
                  className="btn btn-primary"
                  onClick={() => {
                    if (step === 'cart') setStep('shipping')
                    else if (step === 'shipping') {
                      if (shippingData.fullName && shippingData.address && shippingData.city) {
                        setStep('payment')
                      } else {
                        alert('Please fill all shipping details')
                      }
                    }
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {step === 'payment' ? 'Place Order' : 'Continue'}
                </motion.button>
              )}

              {step === 'confirmation' && (
                <motion.button
                  className="btn btn-primary"
                  onClick={handlePlaceOrder}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Complete Purchase
                </motion.button>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Checkout