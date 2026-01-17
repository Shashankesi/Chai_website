import { useState } from 'react'
import './App.css'
import Navbar from './components/Navrbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Contact from './components/Contact'
import Cart from './components/Cart'
import OrderModal from './components/OrderModal'
import Checkout from './components/Checkout'
import ScrollToTop from './components/ScrollToTop'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const [selectedTea, setSelectedTea] = useState(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const addToCart = (tea, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === tea.id)
      if (existing) {
        return prev.map(item =>
          item.id === tea.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      }
      return [...prev, { ...tea, quantity }]
    })
  }

  const removeFromCart = (teaId) => {
    setCartItems(prev => prev.filter(item => item.id !== teaId))
  }

  const updateQuantity = (teaId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(teaId)
    } else {
      setCartItems(prev =>
        prev.map(item => (item.id === teaId ? { ...item, quantity } : item))
      )
    }
  }

  return (
    <div className="app">
      <Navbar cartCount={cartItems.length} onCartClick={() => setIsCartOpen(!isCartOpen)} />
      <main>
        <Hero onOrderClick={() => setIsOrderModalOpen(true)} />
        <Menu onAddToCart={(tea) => {
          setSelectedTea(tea)
          setIsOrderModalOpen(true)
        }} />
        <About />
        <Contact />
      </main>
      
      {isCartOpen && (
        <Cart 
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={() => {
            setIsCartOpen(false)
            setIsCheckoutOpen(true)
          }}
        />
      )}

      {isOrderModalOpen && (
        <OrderModal
          tea={selectedTea}
          onClose={() => {
            setIsOrderModalOpen(false)
            setSelectedTea(null)
          }}
          onAddToCart={addToCart}
        />
      )}

      {isCheckoutOpen && (
        <Checkout
          items={cartItems}
          total={cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
          onClose={() => setIsCheckoutOpen(false)}
          onComplete={() => {
            setIsCheckoutOpen(false)
            setCartItems([])
            setIsCartOpen(false)
          }}
        />
      )}

      <ScrollToTop />
    </div>
  )
}

export default App
