import React from 'react'
import './About.css'
import { motion } from 'framer-motion'
import { FaLeaf, FaHeart, FaMugHot } from 'react-icons/fa'

const About = () => {
  const features = [
    {
      icon: <FaLeaf />,
      title: 'Premium Leaves',
      description: 'Hand-picked from the finest tea gardens of India',
    },
    {
      icon: <FaHeart />,
      title: 'Crafted with Love',
      description: 'Every blend is prepared with passion and tradition',
    },
    {
      icon: <FaMugHot />,
      title: 'Perfect Warmth',
      description: 'Brewing comfort, one cup at a time',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="about" className="about">
      <motion.div
        className="about-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        {/* Left Content */}
        <motion.div className="about-content" variants={itemVariants}>
          <h2 className="about-title">
            Our <span className="hindi">चाय</span> Story
          </h2>

          <p className="about-text">
            From the bustling streets of India to your home, our chai carries with it centuries of
            tradition, warmth, and love. Every cup we serve is a celebration of Indian culture, a
            tribute to the chai wallahs who've perfected this art over generations.
          </p>

          <p className="about-text">
            We believe that chai is more than just a beverage—it's a moment of pause, a connection
            with loved ones, and a journey through flavors that tell stories of spice routes and
            mountain gardens. Our carefully curated blends combine premium tea leaves with authentic
            spices to bring you the true essence of Indian chai.
          </p>

          <div className="about-features">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Images */}
        <motion.div className="about-images" variants={itemVariants}>
          <motion.div
            className="about-image-wrapper"
            whileHover={{ scale: 1.05, rotate: 2 }}
          >
            <img src="/images/tea.jpg" alt="chai culture" className="about-image main" />
          </motion.div>
          <motion.div
            className="about-image-wrapper secondary"
            whileHover={{ scale: 1.05, rotate: -2 }}
          >
            <img src="/images/tea1.jpeg" alt="chai preparation" className="about-image" />
          </motion.div>
          <motion.div
            className="about-image-wrapper tertiary"
            whileHover={{ scale: 1.05, rotate: 1 }}
          >
            <img src="/images/tea2.jpg" alt="chai experience" className="about-image" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Values Section */}
      <motion.div
        className="values-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="values-container">
          <h3>Why Choose Our Chai?</h3>
          <div className="values-grid">
            <div className="value-item">
              <h4>🌿 Organic & Pure</h4>
              <p>No artificial flavors or preservatives</p>
            </div>
            <div className="value-item">
              <h4>♻️ Sustainable</h4>
              <p>Ethically sourced from responsible farmers</p>
            </div>
            <div className="value-item">
              <h4>🎯 Quality Assured</h4>
              <p>Every batch tested for purity and freshness</p>
            </div>
            <div className="value-item">
              <h4>❤️ Community</h4>
              <p>Supporting local chai culture and artisans</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default About