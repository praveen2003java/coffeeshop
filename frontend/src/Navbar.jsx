import './Navbar.css'

function Navbar({ cartCount, onCartClick }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">☕</span>
          <span className="logo-text">Brew Haven</span>
        </div>
        
        <button 
          className="cart-button"
          onClick={onCartClick}
        >
          <span className="cart-icon">🛒</span>
          <span className="cart-text">Cart</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
