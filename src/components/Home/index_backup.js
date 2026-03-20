import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import CartContext from '../../context/CartContext'
import './index.css'

const dishesApiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

class Home extends Component {
  state = {
    categoriesList: [],
    activeTabId: '',
    isLoading: true,
    dishQuantities: {},
    restaurantName: '',
  }

  componentDidMount() {
    const token = Cookies.get('jwt_token')
    if (token === undefined) {
      const {history} = this.props
      history.replace('/login')
      return
    }
    this.fetchRestaurantData()
  }

  fetchRestaurantData = async () => {
    const response = await fetch(dishesApiUrl)
    const data = await response.json()
    const tableData = data.table[0]
    const restaurantName = tableData.restaurant_name
    const menuList = tableData.table_menu_list

    const categories = menuList.map(cat => ({
      categoryId: cat.menu_category_id,
      categoryName: cat.menu_category,
      dishes: cat.category_dishes.map(dish => ({
        dishId: dish.dish_id,
        dishName: dish.dish_name,
        dishPrice: dish.dish_price,
        dishImage: dish.dish_image,
        dishCurrency: dish.dish_currency,
        dishCalories: dish.dish_calories,
        dishDescription: dish.dish_description,
        dishAvailability: dish.dish_Availability,
        dishType: dish.dish_Type,
        addonCat: dish.addonCat,
      })),
    }))

    this.setState({
      categoriesList: categories,
      restaurantName,
      activeTabId: categories[0]?.categoryId || '',
      isLoading: false,
    })
  }

  onClickTab = id => this.setState({activeTabId: id})

  onIncrease = id =>
    this.setState(prev => ({
      dishQuantities: {
        ...prev.dishQuantities,
        [id]: (prev.dishQuantities[id] || 0) + 1,
      },
    }))

  onDecrease = id =>
    this.setState(prev => {
      const cur = prev.dishQuantities[id] || 0
      if (cur === 0) return prev
      return {
        dishQuantities: {
          ...prev.dishQuantities,
          [id]: cur - 1,
        },
      }
    })

  renderDishList = (dishes, addCartItem) => {
    const {dishQuantities} = this.state
    return (
      <ul className='dishes-ul'>
        {dishes.map(dish => {
          const qty = dishQuantities[dish.dishId] || 0
          return (
            <li key={dish.dishId} className='dish-li'>
              <div className='dish-type-col'>
                {dish.dishType === 1 ? (
                  <img
                    src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Veg_symbol.svg/1200px-Veg_symbol.svg.png'
                    alt='veg'
                    className='veg-nonveg-icon'
                  />
                ) : (
                  <img
                    src='https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Non_veg_symbol.svg/1200px-Non_veg_symbol.svg.png'
                    alt='non-veg'
                    className='veg-nonveg-icon'
                  />
                )}
              </div>

              <div className='dish-center-col'>
                <h3 className='dish-name'>{dish.dishName}</h3>
                <p className='dish-price'>{`${dish.dishCurrency} ${dish.dishPrice}`}</p>
                <p className='dish-desc'>{dish.dishDescription}</p>
                <p className='dish-cal'>{`${dish.dishCalories} calories`}</p>

                {dish.addonCat && dish.addonCat.length > 0 && (
                  <p className='customization-text'>Customizations available</p>
                )}

                {dish.dishAvailability ? (
                  <div className='qty-and-cart'>
                    <div className='qty-controller'>
                      <button
                        type='button'
                        className='qty-btn'
                        onClick={() => this.onDecrease(dish.dishId)}
                      >
                        -
                      </button>
                      <p className='qty-value'>{qty}</p>
                      <button
                        type='button'
                        className='qty-btn'
                        onClick={() => this.onIncrease(dish.dishId)}
                      >
                        +
                      </button>
                    </div>
                    {qty > 0 && (
                      <button
                        type='button'
                        className='add-to-cart-btn'
                        onClick={() =>
                          addCartItem({
                            dishId: dish.dishId,
                            dishName: dish.dishName,
                            dishPrice: dish.dishPrice,
                            dishImage: dish.dishImage,
                            dishCurrency: dish.dishCurrency,
                            quantity: qty,
                          })
                        }
                      >
                        ADD TO CART
                      </button>
                    )}
                  </div>
                ) : (
                  <p className='not-available-text'>Not available</p>
                )}
              </div>

              <div className='dish-right-col'>
                <img
                  src={dish.dishImage}
                  alt={dish.dishName}
                  className='dish-thumbnail'
                />
              </div>
            </li>
          )
        })}
      </ul>
    )
  }

  render() {
    const {categoriesList, activeTabId, isLoading, restaurantName} = this.state
    const activeCat = categoriesList.find(c => c.categoryId === activeTabId)

    return (
      <CartContext.Consumer>
        {value => {
          const {addCartItem} = value
          return (
            <div className='home-wrap'>
              <Header />
              {isLoading ? (
                <div className='loader-wrap'>
                  <Loader
                    type='TailSpin'
                    color='#f97316'
                    height={60}
                    width={60}
                  />
                </div>
              ) : (
                <>
                  <div className='restaurant-hero'>
                    <h1 className='hero-name'>{restaurantName}</h1>
                    <p className='hero-location'>Hyderabad, Telangana</p>
                  </div>
                  <div className='menu-tabs'>
                    {categoriesList.map(cat => (
                      <button
                        key={cat.categoryId}
                        type='button'
                        className={`menu-tab-btn ${
                          cat.categoryId === activeTabId
                            ? 'active-menu-tab'
                            : ''
                        }`}
                        onClick={() => this.onClickTab(cat.categoryId)}
                      >
                        {cat.categoryName}
                      </button>
                    ))}
                  </div>
                  {activeCat &&
                    this.renderDishList(activeCat.dishes, addCartItem)}
                </>
              )}
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default Home
