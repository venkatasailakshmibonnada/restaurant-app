import React, {Component} from 'react'
import Cookies from 'js-cookie'
import CartContext from '../../context/CartContext'
import CartItem from '../CartItem'
import Header from '../Header'
import './index.css'

const emptyCartImageUrl =
  'https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png'

class Cart extends Component {
  componentDidMount() {
    const token = Cookies.get('jwt_token')
    if (token === undefined) {
      const {history} = this.props
      history.replace('/login')
    }
  }

  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList, removeAllCartItems} = value
          const cartCount = cartList.reduce(
            (acc, item) => acc + item.quantity,
            0,
          )
          return (
            <div className='cart-container'>
              <Header restaurantName='UNI Resto Cafe' />
              <div className='cart-content'>
                {cartList.length === 0 ? (
                  <div className='empty-cart-container'>
                    <img
                      src={emptyCartImageUrl}
                      alt='cart empty'
                      className='empty-cart-image'
                    />
                    <p className='empty-cart-heading'>No Order Yet!</p>
                  </div>
                ) : (
                  <div className='cart-items-container'>
                    <ul className='cart-list'>
                      {cartList.map(cartItem => (
                        <CartItem
                          key={cartItem.dish_id}
                          cartItemDetails={cartItem}
                        />
                      ))}
                    </ul>
                    <div className='cart-footer'>
                      <p className='cart-total'>Total: {cartCount} Items</p>
                      <button
                        type='button'
                        className='remove-all-btn'
                        onClick={removeAllCartItems}
                      >
                        Remove All
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default Cart
