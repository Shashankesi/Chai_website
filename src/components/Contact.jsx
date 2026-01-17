import React, { useState } from 'react'
import './Contact.css'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone',
      value: '+91 98765 43210',
      subtext: 'Mon-Fri: 10AM - 6PM',
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      value: 'hello@chaiworld.com',
      subtext: 'We reply within 24 hours',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Location',
      value: 'New Delhi, India',
      subtext: 'Chai Capital of the World',
    },
    {
      icon: <FaClock />,
      title: 'Hours',
      value: '10:00 AM - 8:00 PM',
      subtext: 'All days',
    },
  ]

  return (
    <section id="contact" className="contact">
      {/* Header */}
      <motion.div
        className="contact-header"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="contact-title">
          Get in Touch with <span className="hindi">चाय</span> World
        </h2>
        <p className="contact-subtitle">
          Have questions? We'd love to hear from you. Send us a message!
        </p>
      </motion.div>

      <div className="contact-container">
        {/* Contact Form */}
        <motion.div
          className="contact-form-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3 className="form-title">Send us a Message</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <motion.div className="form-group" variants={itemVariants}>
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </motion.div>

            <motion.div className="form-group" variants={itemVariants}>
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </motion.div>

            <motion.div className="form-group" variants={itemVariants}>
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
              />
            </motion.div>

            <motion.div className="form-group" variants={itemVariants}>
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="How can we help?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </motion.div>

            <motion.div className="form-group full" variants={itemVariants}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us more..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </motion.div>

            <motion.button
              type="submit"
              className="btn btn-primary submit-btn"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={submitted}
            >
              {submitted ? 'Message Sent! ✓' : 'Send Message'}
            </motion.button>
          </form>

          {submitted && (
            <motion.div
              className="success-message"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              Thank you! We'll get back to you soon. ☕
            </motion.div>
          )}
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="contact-info-wrapper"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3 className="info-title">Contact Information</h3>

          <div className="contact-info-grid">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                className="info-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="info-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p className="info-value">{item.value}</p>
                <p className="info-subtext">{item.subtext}</p>
              </motion.div>
            ))}
          </div>

          {/* Social Media */}
          <div className="social-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              {[FaFacebook, FaInstagram, FaTwitter].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="social-link"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <motion.div
            className="map-placeholder"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="map-icon">📍</div>
            <p>New Delhi, India</p>
            <small>Visit our shop or order online</small>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact