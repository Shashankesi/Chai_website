import React, { useEffect, useState } from 'react'
import './Hero.css'
import { motion } from 'framer-motion'
import { FaArrowDown } from 'react-icons/fa'

const Hero = ({ onOrderClick }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Gradient text animation
  const gradientText = (text) => {
    return text.split('').map((char, index) => (
      <motion.span
        key={index}
        className="gradient-letter"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.5 }}
      >
        {char}
      </motion.span>
    ))
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, duration: 0.6 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  // Steam particles
  const Steam = () => (
    <>
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="steam-particle"
          initial={{
            opacity: 0,
            y: 0,
            x: -20 + Math.random() * 40,
          }}
          animate={{
            opacity: [0, 0.6, 0],
            y: -80,
            x: -20 + Math.random() * 40,
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.3,
          }}
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '180px',
          }}
        >
          <div className="steam-blob" />
        </motion.div>
      ))}
    </>
  )

  // Floating leaf animation
  const FloatingLeaf = ({ src, style }) => (
    <motion.img
      src={src}
      alt="floating leaf"
      className="floating-leaf"
      style={style}
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
        rotate: [0, 5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )

  return (
    <section id="home" className="hero">
      <motion.div
        className="hero-background"
        style={{
          backgroundPositionX: mousePosition.x * 0.05,
          backgroundPositionY: mousePosition.y * 0.05,
        }}
      />

      {/* Floating Leaves */}
      <FloatingLeaf src="/images/leaf.png" style={{ top: '10%', left: '5%', width: '140px' }} />
      <FloatingLeaf src="/images/leaf2.png" style={{ top: '25%', right: '10%', width: '150px' }} />
      <FloatingLeaf src="/images/leaf.png" style={{ bottom: '20%', left: '8%', width: '135px' }} />
      <FloatingLeaf src="/images/leaf2.png" style={{ bottom: '15%', right: '5%', width: '145px' }} />

      {/* Main Content */}
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="hero-title" variants={itemVariants}>
          The Taste of <span className="hindi">चाय</span>
        </motion.h1>

        <motion.p className="hero-subtitle" variants={itemVariants}>
          From the streets of India to your home, experience the warmth, aroma, and soul of real chai.
          Every sip tells a story, every cup brings comfort, memories, and happiness into your day.
        </motion.p>

        <motion.div className="hero-buttons" variants={containerVariants}>
          <motion.button
            className="btn btn-primary"
            variants={itemVariants}
            onClick={onOrderClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Order Now ☕
          </motion.button>
          <motion.button
            className="btn btn-secondary"
            variants={itemVariants}
            onClick={() => {
              document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.button>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          variants={itemVariants}
        >
          <FaArrowDown />
        </motion.div>
      </motion.div>

      {/* Tea Cup with Steam */}
      <motion.div className="cup-container">
        <Steam />
        <motion.img
          src="/images/cup.png"
          alt="chai cup"
          className="cup"
          initial={{ y: 200, rotate: -30, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
          whileHover={{ scale: 1.05 }}
        />
      </motion.div>

      {/* Tea Images */}
      <motion.img
        src="./images/tea.jpg"
        alt="chai"
        className="tea-image"
        initial={{ x: -300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
      />
    </section>
  )
}

export default Hero
