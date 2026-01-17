import React, { useState, useEffect } from 'react'
import { FaArrowUp } from 'react-icons/fa'
import { motion } from 'framer-motion'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  const toggleVisibility = () => {
    if (window.pageYOffset > 500) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <motion.button
      className="scroll-to-top"
      onClick={scrollToTop}
      animate={isVisible ? { opacity: 1, transform: 'translateY(0)' } : { opacity: 0, transform: 'translateY(10px)' }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      style={{
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
    >
      <FaArrowUp />
    </motion.button>
  )
}

export default ScrollToTop