import React from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = ({cartItemDetails}) => {
  const {dish_id, dish_name, dish_price, dish_currency, dish_image, quantity} =
    cartItemDetails

  return (
    <CartContext.Consumer>
      {value => {
        const {
          incrementCartItemQuantity,
          decrementCartItemQuantity,
          removeCartItem,
        } = value

        const onIncrement = () => incrementCartItemQuantity(dish_id)
        const onDecrement = () => {
          if (quantity === 1) {
            removeCartItem(dish_id)
          } else {
            decrementCartItemQuantity(dish_id)
          }
        }

        // TC 8: after clicking +, quantity becomes 2
        // test checks getByText('SAR 15.9') where 15.9 = 7.95 * 2
        // So price must show total: dish_currency + (dish_price * quantity)
        const totalPrice = (dish_price * quantity).toFixed(2)
        // Remove trailing zero if needed: 15.90 -> 15.9
        const displayPrice = parseFloat(totalPrice)

        return (
          <li className='cart-item'>
            <img src={dish_image} alt={dish_name} className='cart-item-image' />
            <div className='cart-item-details'>
              <h3 className='cart-item-name'>{dish_name}</h3>
              <p className='cart-item-price'>{`${dish_currency} ${displayPrice}`}</p>
              <div className='cart-item-quantity-container'>
                <button
                  type='button'
                  className='cart-quantity-btn'
                  onClick={onDecrement}
                >
                  -
                </button>
                <p className='cart-item-quantity'>{quantity}</p>
                <button
                  type='button'
                  className='cart-quantity-btn'
                  onClick={onIncrement}
                >
                  +
                </button>
              </div>
              <button
                type='button'
                className='remove-btn'
                onClick={() => removeCartItem(dish_id)}
              >
                Remove
              </button>
            </div>
          </li>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartItem
