import {Component} from 'react'
import './RestaurantApp.css'

const API_URL =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

const STATUS = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class RestaurantApp extends Component {
  state = {
    restaurantName: '',
    menuData: [],
    activeCategory: '',
    cartItems: {},
    apiStatus: STATUS.initial,
  }

  componentDidMount() {
    this.fetchMenu()
  }

  fetchMenu = async () => {
    this.setState({apiStatus: STATUS.loading})
    try {
      const response = await fetch(API_URL)
      const data = await response.json()
      const firstRestaurant = data[0]
      const {restaurant_name: restaurantName} = firstRestaurant
      const {table_menu_list: menuData} = firstRestaurant
      const {menu_category: firstCategory} = menuData[0]
      this.setState({
        restaurantName,
        menuData,
        activeCategory: firstCategory,
        apiStatus: STATUS.success,
      })
    } catch (err) {
      this.setState({apiStatus: STATUS.failure})
    }
  }

  onSelectCategory = category => {
    this.setState({activeCategory: category})
  }

  onAddDish = dishId => {
    const {cartItems} = this.state
    const prevCount = cartItems[dishId] || 0
    this.setState({
      cartItems: {
        ...cartItems,
        [dishId]: prevCount + 1,
      },
    })
  }

  onRemoveDish = dishId => {
    const {cartItems} = this.state
    const prevCount = cartItems[dishId] || 0
    if (prevCount <= 0) {
      return
    }
    const updated = {...cartItems}
    if (updated[dishId] === 1) {
      delete updated[dishId]
    } else {
      updated[dishId] -= 1
    }
    this.setState({cartItems: updated})
  }

  getTotalCartCount = () => {
    const {cartItems} = this.state
    return Object.values(cartItems).reduce((acc, val) => acc + val, 0)
  }

  getActiveDishes = () => {
    const {menuData, activeCategory} = this.state
    const found = menuData.find(cat => cat.menu_category === activeCategory)
    return found ? found.category_dishes : []
  }

  renderHeader = () => {
    const {restaurantName} = this.state
    const cartCount = this.getTotalCartCount()
    return (
      <header className="header">
        <h1 className="restaurant-name">{restaurantName}</h1>
        <div className="cart-container">
          <p className="my-orders-text">My Orders</p>
          <div className="cart-icon-wrapper">
            <span className="cart-icon">&#128722;</span>
            <span className="cart-count">{cartCount}</span>
          </div>
        </div>
      </header>
    )
  }

  renderCategoryTabs = () => {
    const {menuData, activeCategory} = this.state
    return (
      <nav className="category-tabs">
        {menuData.map(cat => {
          const {menu_category: categoryName} = cat
          const isActive = activeCategory === categoryName
          return (
            <button
              key={categoryName}
              className={`tab-btn ${isActive ? 'active' : ''}`}
              onClick={() => this.onSelectCategory(categoryName)}
              type="button"
            >
              {categoryName}
            </button>
          )
        })}
      </nav>
    )
  }

  renderDishItem = dish => {
    const {cartItems} = this.state
    const {
      dish_id: dishId,
      dish_Type: dishType,
      dish_name: dishName,
      dish_currency: dishCurrency,
      dish_price: dishPrice,
      dish_description: dishDescription,
      dish_calories: dishCalories,
      dish_image: dishImage,
      dish_Availability: dishAvailability,
      addonCat,
    } = dish

    const isVeg = dishType === 1 || dishType === 2
    const quantity = cartItems[dishId] || 0

    return (
      <div key={dishId} className="dish-item">
        <div className={`veg-icon ${isVeg ? 'veg' : 'non-veg'}`}>
          <div className="veg-dot" />
        </div>
        <div className="dish-info">
          <h2 className="dish-name">{dishName}</h2>
          <p className="dish-price">
            {dishCurrency} {dishPrice}
          </p>
          <p className="dish-description">{dishDescription}</p>
          {dishAvailability && (
            <div className="qty-controls">
              <button
                className="qty-btn"
                onClick={() => this.onRemoveDish(dishId)}
                type="button"
              >
                -
              </button>
              <p className="qty-count">{quantity}</p>
              <button
                className="qty-btn"
                onClick={() => this.onAddDish(dishId)}
                type="button"
              >
                +
              </button>
            </div>
          )}
          {dishAvailability === false && (
            <p className="not-available-text">Not available</p>
          )}
          {dishAvailability === true && addonCat && addonCat.length > 0 && (
            <p className="customizations-text">Customizations available</p>
          )}
        </div>
        <div className="dish-right">
          {dishCalories > 0 && (
            <p className="dish-calories">{dishCalories} calories</p>
          )}
          <img
            src={dishImage}
            alt={dishName}
            className="dish-image"
            onError={e => {
              e.target.style.display = 'none'
            }}
          />
        </div>
      </div>
    )
  }

  renderDishList = () => {
    const activeDishes = this.getActiveDishes()
    return (
      <main className="dish-list">
        {activeDishes.map(dish => this.renderDishItem(dish))}
      </main>
    )
  }

  renderSuccess = () => (
    <>
      {this.renderHeader()}
      {this.renderCategoryTabs()}
      {this.renderDishList()}
    </>
  )

  renderLoading = () => (
    <div className="loader-container">
      <p className="loader-text">Loading...</p>
    </div>
  )

  renderFailure = () => (
    <div className="loader-container">
      <p className="failure-text">Something went wrong. Please try again.</p>
      <button className="retry-btn" onClick={this.fetchMenu} type="button">
        Retry
      </button>
    </div>
  )

  render() {
    const {apiStatus} = this.state

    return (
      <div className="restaurant-app">
        {apiStatus === STATUS.loading && this.renderLoading()}
        {apiStatus === STATUS.failure && this.renderFailure()}
        {apiStatus === STATUS.success && this.renderSuccess()}
      </div>
    )
  }
}

export default RestaurantApp
