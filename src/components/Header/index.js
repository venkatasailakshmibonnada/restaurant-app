import './Header.css'

const Header = props => {
  const {cartCount} = props
  return (
    <header className="header">
      <h1 className="restaurant-name">UNI Resto Cafe</h1>
      <div className="cart-container">
        <span className="my-orders-text">My Orders</span>
        <div className="cart-icon-wrapper">
          <span className="cart-icon">🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </div>
      </div>
    </header>
  )
}

export default Header
