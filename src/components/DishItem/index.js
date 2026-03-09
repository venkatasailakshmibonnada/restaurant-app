import './DishItem.css'

const DishItem = props => {
  const {dish, quantity, onAdd, onRemove} = props
  const {
    dish_id: dishId,
    dish_Type: dishType,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_description: dishDescription,
    dish_calories: dishCalories,
    dish_image: dishImage,
    dish_Availability: dishAvailability,
    addonCat,
  } = dish

  const isVeg = dishType === 1 || dishType === 2

  return (
    <div className="dish-item">
      {/* Veg / Non-Veg Icon */}
      <div className={`veg-icon ${isVeg ? 'veg' : 'non-veg'}`}>
        <div className="veg-dot" />
      </div>

      {/* Dish Info */}
      <div className="dish-info">
        <p className="dish-name">{dishName}</p>
        <p className="dish-price">SAR {dishPrice}</p>
        <p className="dish-description">{dishDescription}</p>

        {dishAvailability ? (
          <>
            <div className="qty-controls">
              <button
                className="qty-btn"
                onClick={() => onRemove(dishId)}
                type="button"
              >
                −
              </button>
              <span className="qty-count">{quantity}</span>
              <button
                className="qty-btn"
                onClick={() => onAdd(dishId)}
                type="button"
              >
                +
              </button>
            </div>
            {addonCat && addonCat.length > 0 && (
              <p className="customizations-text">Customizations available</p>
            )}
          </>
        ) : (
          <p className="not-available-text">Not available</p>
        )}
      </div>

      {/* Right side: calories + image */}
      <div className="dish-right">
        {dishCalories > 0 && (
          <p className="dish-calories">{dishCalories} calories</p>
        )}
        {dishImage && (
          <img
            src={dishImage}
            alt={dishName}
            className="dish-image"
            onError={e => {
              e.target.style.display = 'none'
            }}
          />
        )}
      </div>
    </div>
  )
}

export default DishItem
