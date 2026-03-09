import './CategoryTabs.css'

const CategoryTabs = props => {
  const {categories, activeCategory, onSelectCategory} = props
  return (
    <nav className="category-tabs">
      {categories.map(cat => {
        const {menu_category: categoryName} = cat
        const isActive = activeCategory === categoryName
        return (
          <button
            key={categoryName}
            className={`tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => onSelectCategory(categoryName)}
            type="button"
          >
            {categoryName}
          </button>
        )
      })}
    </nav>
  )
}

export default CategoryTabs
