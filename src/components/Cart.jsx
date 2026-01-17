import React from 'react'
import './Cart.css'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaTrash, FaMinus, FaPlus, FaShoppingCart } from 'react-icons/fa'

const Cart = ({ items, onClose, onUpdateQuantity, onRemove, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const drawerVariants = {
    hidden: { x: '100%', opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
    exit: {
      x: '100%',
      opacity: 0,
      transition: { duration: 0.3 },
    },
  }

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  }

  return (
    <AnimatePresence>
      <motion.div
        className="cart-backdrop"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      >
        <motion.div
          className="cart-drawer"
          variants={drawerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <motion.div
            className="cart-header"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="cart-title">
              <FaShoppingCart className="cart-icon" />
              <h2>Your Cart</h2>
            </div>
            <motion.button
              className="cart-close"
              onClick={onClose}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTimes />
            </motion.button>
          </motion.div>

          {/* Items */}
          <div className="cart-items">
            {items.length === 0 ? (
              <motion.div
                className="empty-cart"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="empty-icon">☕</div>
                <p>Your cart is empty</p>
                <p className="empty-subtext">Add some chai to get started!</p>
              </motion.div>
            ) : (
              <AnimatePresence mode="wait">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    className="cart-item"
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    layout
                  >
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p className="cart-item-price">₹{item.price}</p>
                    </div>

                    <div className="cart-item-controls">
                      <motion.button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FaMinus />
                      </motion.button>
                      <motion.span
                        className="quantity"
                        key={item.quantity}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                      >
                        {item.quantity}
                      </motion.span>
                      <motion.button
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FaPlus />
                      </motion.button>
                    </div>

                    <div className="cart-item-subtotal">
                      ₹{item.price * item.quantity}
                    </div>

                    <motion.button
                      className="cart-remove"
                      onClick={() => onRemove(item.id)}
                      whileHover={{ scale: 1.2, color: '#d32f2f' }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaTrash />
                    </motion.button>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <motion.div
              className="cart-footer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="cart-summary">
                <div className="summary-item">
                  <span>Subtotal:</span>
                  <span>₹{total}</span>
                </div>
                <div className="summary-item">
                  <span>Delivery:</span>
                  <span className="free">Free</span>
                </div>
                <div className="summary-item total">
                  <span>Total:</span>
                  <motion.span
                    key={total}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    ₹{total}
                  </motion.span>
                </div>
              </div>

              <motion.button
                className="btn btn-primary btn-checkout"
                onClick={onCheckout}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Proceed to Checkout
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Cart