import React, {Component} from 'react'
import Cookies from 'js-cookie'
import CartContext from '../../context/CartContext'
import Header from '../Header'
import './index.css'

const dishesApiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

class Home extends Component {
  state = {
    restaurantName: '',
    tableMenuList: [],
    activeMenuCategory: '',
    dishQuantities: {},
    isLoading: true,
  }

  componentDidMount() {
    const token = Cookies.get('jwt_token')
    if (token === undefined) {
      const {history} = this.props
      history.replace('/login')
      return
    }
    this.fetchDishes()
  }

  fetchDishes = async () => {
    const response = await fetch(dishesApiUrl)
    const data = await response.json()
    const restaurantName = data[0].restaurant_name
    const tableMenuList = data[0].table_menu_list
    const activeMenuCategory = tableMenuList[0].menu_category
    const dishQuantities = {}
    tableMenuList.forEach(category => {
      category.category_dishes.forEach(dish => {
        dishQuantities[dish.dish_id] = 0
      })
    })
    this.setState({
      restaurantName,
      tableMenuList,
      activeMenuCategory,
      dishQuantities,
      isLoading: false,
    })
  }

  onClickMenuCategory = category => {
    this.setState({activeMenuCategory: category})
  }

  onIncrementDishQuantity = dishId => {
    this.setState(prevState => ({
      dishQuantities: {
        ...prevState.dishQuantities,
        [dishId]: (prevState.dishQuantities[dishId] || 0) + 1,
      },
    }))
  }

  onDecrementDishQuantity = dishId => {
    this.setState(prevState => {
      const current = prevState.dishQuantities[dishId] || 0
      if (current === 0) return null
      return {
        dishQuantities: {
          ...prevState.dishQuantities,
          [dishId]: current - 1,
        },
      }
    })
  }

  render() {
    const {
      isLoading,
      restaurantName,
      tableMenuList,
      activeMenuCategory,
      dishQuantities,
    } = this.state

    const activeCategory = tableMenuList.find(
      c => c.menu_category === activeMenuCategory,
    )

    return (
      <CartContext.Consumer>
        {value => {
          const {addCartItem} = value
          return (
            <div className='home-container'>
              <Header restaurantName={restaurantName} />
              {isLoading ? (
                <div className='loader-container'>
                  <p>Loading...</p>
                </div>
              ) : (
                <div className='menu-container'>
                  <ul className='menu-category-list'>
                    {tableMenuList.map(category => (
                      <li key={category.menu_category}>
                        <button
                          type='button'
                          className={`menu-category-btn ${
                            activeMenuCategory === category.menu_category
                              ? 'active-menu-category-btn'
                              : ''
                          }`}
                          onClick={() =>
                            this.onClickMenuCategory(category.menu_category)
                          }
                        >
                          {category.menu_category}
                        </button>
                      </li>
                    ))}
                  </ul>

                  {activeCategory && (
                    <ul className='dishes-list'>
                      {activeCategory.category_dishes.map(dish => {
                        const quantity = dishQuantities[dish.dish_id] || 0
                        const {
                          dish_id,
                          dish_name,
                          dish_price,
                          dish_currency,
                          dish_calories,
                          dish_description,
                          dish_image,
                          dish_Availability,
                          addonCat,
                        } = dish

                        return (
                          <li key={dish_id} className='dish-item'>
                            <div className='dish-info'>
                              <h3 className='dish-name'>{dish_name}</h3>
                              <p className='dish-price'>{`${dish_currency} ${dish_price}`}</p>
                              <p className='dish-description'>
                                {dish_description}
                              </p>
                              <p className='dish-calories'>
                                {dish_calories} calories
                              </p>
                              {addonCat && addonCat.length > 0 && (
                                <p className='dish-customization'>
                                  Customizations available
                                </p>
                              )}
                              {dish_Availability ? (
                                <div className='dish-quantity-container'>
                                  <button
                                    type='button'
                                    className='quantity-btn'
                                    onClick={() =>
                                      this.onDecrementDishQuantity(dish_id)
                                    }
                                  >
                                    -
                                  </button>
                                  <p className='dish-quantity'>
                                    {String(quantity)}
                                  </p>
                                  <button
                                    type='button'
                                    className='quantity-btn'
                                    onClick={() =>
                                      this.onIncrementDishQuantity(dish_id)
                                    }
                                  >
                                    +
                                  </button>
                                  {quantity > 0 && (
                                    <button
                                      type='button'
                                      className='add-to-cart-btn'
                                      onClick={() =>
                                        addCartItem({...dish, quantity})
                                      }
                                    >
                                      ADD TO CART
                                    </button>
                                  )}
                                </div>
                              ) : (
                                <p className='not-available'>Not available</p>
                              )}
                            </div>
                            <img
                              src={dish_image}
                              alt={dish_name}
                              className='dish-image'
                            />
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default Home
