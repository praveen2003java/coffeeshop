import { useState, useEffect } from 'react'
import './App.css'
import Cart from './Cart'
import Checkout from './Checkout'
import Reviews from './Reviews'
import Feedback from './Feedback'
import Navbar from './Navbar'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cartItems, setCartItems] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutTotal, setCheckoutTotal] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [sessionId] = useState(Date.now().toString())

  useEffect(() => {
    console.log('Fetching products...')
    fetch('http://localhost:8080/api/products')
      .then(response => {
        console.log('Response status:', response.status)
        if (!response.ok) throw new Error('Failed to fetch')
        return response.json()
      })
      .then(data => {
        console.log('Products loaded:', data)
        setProducts(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching products:', error)
        setLoading(false)
      })
  }, [])

  const handleAddToCart = (product) => {
    const existingItem = cartItems.find(item => item.product.id === product.id)
    
    if (existingItem) {
      // If product already in cart, increase quantity
      setCartItems(cartItems.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      // Add new item to cart
      const newCartItem = {
        id: Date.now(),
        product: product,
        quantity: 1,
        price: product.price
      }
      setCartItems([...cartItems, newCartItem])
    }
  }

  const handleIncreaseQuantity = (itemId) => {
    setCartItems(cartItems.map(item =>
      item.id === itemId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ))
  }

  const handleDecreaseQuantity = (itemId) => {
    setCartItems(cartItems.map(item =>
      item.id === itemId && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter(item => item.quantity > 0))
  }

  const handleRemoveItem = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId))
  }

  const handleCheckout = (total) => {
    setCheckoutTotal(total)
    setShowCheckout(true)
    setShowCart(false)
  }

  const handlePayment = (paymentData) => {
    const params = new URLSearchParams({
      customerName: paymentData.name,
      customerEmail: paymentData.email,
      totalAmount: checkoutTotal,
      paymentMethod: paymentData.paymentMethod
    })

    fetch(`http://localhost:8080/api/orders?${params}`, { method: 'POST' })
      .then(response => response.json())
      .then(order => {
        alert(`🎉 Order Placed Successfully!\nOrder ID: #${order.id}`)
        setCartItems([])
        setShowCheckout(false)
      })
      .catch(error => console.error('Error placing order:', error))
  }

  return (
    <div className="app">
      <Navbar cartCount={cartItems.length} onCartClick={() => setShowCart(!showCart)} />
      
      <header className="header">
        <h1>☕ Brew Haven Cafe</h1>
        <p>Your cozy corner for the perfect brew</p>
      </header>

      {showCart && (
        <Cart 
          cartItems={cartItems}
          onRemoveItem={handleRemoveItem}
          onIncreaseQuantity={handleIncreaseQuantity}
          onDecreaseQuantity={handleDecreaseQuantity}
          onCheckout={handleCheckout}
          onClose={() => setShowCart(false)}
        />
      )}

      {showCheckout && (
        <Checkout 
          totalAmount={checkoutTotal}
          onPayment={handlePayment}
          onCancel={() => setShowCheckout(false)}
        />
      )}

      <main>
        <h2>Our Menu</h2>
        {loading ? (
          <p className="loading">Brewing your menu...</p>
        ) : products.length === 0 ? (
          <p className="loading">⚠️ No products available. Please check the backend server.</p>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <span>☕</span>
                </div>
                <h3>{product.name}</h3>
                <p className="description">{product.description}</p>
                <p className="category">{product.category}</p>
                <div className="price-stock">
                  <span className="price">₹{product.price}</span>
                  <span className="stock">Stock: {product.stockQuantity}</span>
                </div>
                <button 
                  className="add-to-cart"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
                
                <button 
                  className="view-reviews-btn"
                  onClick={() => setSelectedProduct(selectedProduct?.id === product.id ? null : product)}
                >
                  {selectedProduct?.id === product.id ? '✕ Hide Reviews' : '👁️ View Reviews'}
                </button>

                {selectedProduct?.id === product.id && (
                  <Reviews productId={product.id} />
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      <Feedback />

      <footer className="footer">
        <p>&copy; 2026 Brew Haven Cafe. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App