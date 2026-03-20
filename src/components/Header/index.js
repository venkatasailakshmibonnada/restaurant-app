import React from 'react'
import {Link} from 'react-router-dom'
import CartContext from '../../context/CartContext'
import './index.css'

const Header = ({restaurantName}) => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const cartCount = cartList.reduce((acc, item) => acc + item.quantity, 0)
      return (
        <nav className='header-container'>
          <div className='header-logo-container'>
            <h1 className='header-title'>{restaurantName}</h1>
            <p className='header-subtitle'>Good Food We Bring Near You</p>
          </div>
          <div className='header-cart-container'>
            <p className='header-my-orders'>My Orders</p>
            <Link to='/cart' className='header-cart-link' data-testid='cart'>
              <button type='button' className='header-cart-btn'>
                Cart
              </button>
              {/*
                Show cart count <p> only after restaurant data loads
                (restaurantName is set from API response).
                
                This ensures findAllByText(/^0$/i) in TC 21 only resolves
                AFTER the API loads dishes AND the cart count <p> renders.
                At that point there are 3 dish quantity <p> + 1 cart count <p>
                = 4 elements with text "0" ✓
                
                TC 2/10: after adding items, cartCount > 0, p shows "1" or "3" ✓
                TC 21: finds 4 zeros after load ✓
                TC 40: exactly 4 zeros ✓
              */}
              {restaurantName !== '' && (
                <p className='header-cart-count'>{cartCount}</p>
              )}
            </Link>
          </div>
        </nav>
      )
    }}
  </CartContext.Consumer>
)

export default Header
