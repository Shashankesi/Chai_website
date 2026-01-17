import React, { useState, useMemo } from 'react'
import './Menu.css'
import { motion, AnimatePresence } from 'framer-motion'
import teasData from '../data/teas.json'
import { FaStar, FaShoppingCart } from 'react-icons/fa'

const Menu = ({ onAddToCart }) => {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredTeas = useMemo(() => {
    if (activeFilter === 'all') return teasData.allTeas
    return teasData.allTeas.filter(tea => tea.category === activeFilter)
  }, [activeFilter])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3 },
    },
  }

  const teaCardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.3 },
    },
  }

  return (
    <section id="menu" className="menu">
      <motion.div
        className="menu-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="menu-title">
          Our Exquisite <span className="hindi">चाय</span> Collection
        </h2>
        <p className="menu-subtitle">
          Hand-picked blends from across India, crafted with passion and tradition
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        className="filter-buttons"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {['all', 'milk', 'masala', 'green', 'herbal'].map((filter) => (
          <motion.button
            key={filter}
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)} Tea
          </motion.button>
        ))}
      </motion.div>

      {/* Tea Cards Grid */}
      <motion.div
        className="tea-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <AnimatePresence mode="wait">
          {filteredTeas.map((tea) => (
            <motion.div
              key={tea.id}
              className="tea-card"
              variants={teaCardVariants}
              exit="exit"
              layout
            >
              <div className="tea-card-image-wrapper">
                <img src={tea.image} alt={tea.name} className="tea-card-image" />
                <motion.div
                  className="tea-card-overlay"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.button
                    className="btn btn-primary add-to-cart-btn"
                    onClick={() => onAddToCart(tea)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaShoppingCart /> Add to Cart
                  </motion.button>
                </motion.div>
              </div>

              <div className="tea-card-content">
                <h3 className="tea-name">{tea.name}</h3>
                <p className="tea-description">{tea.description}</p>

                <div className="tea-rating">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`star ${i < Math.floor(tea.rating) ? 'filled' : ''}`}
                    />
                  ))}
                  <span className="rating-value">({tea.rating})</span>
                </div>

                <div className="tea-footer">
                  <span className="tea-price">₹{tea.price}</span>
                  <motion.button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onAddToCart(tea)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Order
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* No Results */}
      {filteredTeas.length === 0 && (
        <motion.div
          className="no-results"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p>No teas found in this category. Try another!</p>
        </motion.div>
      )}
    </section>
  )
}

export default Menu