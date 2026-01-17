import React, { useState } from 'react'
import './OrderModal.css'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaMinus, FaPlus } from 'react-icons/fa'

const OrderModal = ({ tea, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    onAddToCart(tea || { id: 'default', name: 'Assorted Chai' }, quantity)
    onClose()
  }

  // Default tea if none selected
  const selectedTea = tea || {
    id: 'default',
    name: 'Assorted Chai',
    description: 'A premium selection of our finest chai blends',
    price: 150,
    image: '/images/cup.png',
    details: 'Experience the best of Indian chai culture',
  }

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  }

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  }

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      >
        <motion.div
          className="modal-content order-modal"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <motion.button
            className="modal-close"
            onClick={onClose}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaTimes />
          </motion.button>

          <div className="modal-body">
            {/* Product Image */}
            <motion.div
              className="modal-image"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <img src={selectedTea.image} alt={selectedTea.name} />
            </motion.div>

            {/* Product Details */}
            <motion.div
              className="modal-details"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="modal-title">{selectedTea.name}</h2>
              <p className="modal-description">{selectedTea.description}</p>
              <p className="modal-details-text">{selectedTea.details}</p>

              {/* Price */}
              <div className="modal-price">
                <span className="price">₹{selectedTea.price}</span>
                <span className="per-unit">per cup</span>
              </div>

              {/* Quantity Selector */}
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-control">
                  <motion.button
                    className="qty-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaMinus />
                  </motion.button>
                  <motion.span
                    className="quantity-value"
                    key={quantity}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    {quantity}
                  </motion.span>
                  <motion.button
                    className="qty-btn"
                    onClick={() => setQuantity(quantity + 1)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaPlus />
                  </motion.button>
                </div>
              </div>

              {/* Total */}
              <div className="modal-total">
                <span className="total-label">Total:</span>
                <motion.span
                  className="total-price"
                  key={quantity}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  ₹{selectedTea.price * quantity}
                </motion.span>
              </div>

              {/* Add to Cart Button */}
              <motion.button
                className="btn btn-primary btn-lg"
                onClick={handleAddToCart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Add to Cart ☕
              </motion.button>

              {/* Continue Shopping */}
              <motion.button
                className="btn btn-ghost"
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Continue Shopping
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default OrderModal