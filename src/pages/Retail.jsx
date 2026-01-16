import { useMemo, useState } from 'react'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext.jsx'

const filters = ['All', 'Tea', 'Merch']

const Retail = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const { addToCart, cart, cartTotal } = useStore()

  const filteredProducts = useMemo(() => {
    const activeItems = products.filter((item) => item.active)
    if (activeFilter === 'All') return activeItems
    return activeItems.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  return (
    <div className="stack gap-lg">
      <header className="section-header">
        <p className="eyebrow">Retail</p>
        <h2>High mountain oolongs, single origin teas, and brew tools.</h2>
        <p className="muted">
          Directly sourced oolongs from Taiwan, plus select greens and blends. Add to cart for
          shipping or pre-order for pickup at a farmers market. Brewing tools include gaiwans, sets,
          and strainers.
        </p>
      </header>

      <div className="filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={filter === activeFilter ? 'pill solid' : 'pill ghost'}
            onClick={() => setActiveFilter(filter)}
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <p className="muted">Retail drop coming soon.</p>
      ) : (
        <div className="grid">
          {filteredProducts.map((item) => (
            <article key={item.id} className="product-card">
              <div className="badge">{item.badge}</div>
              {item.image && (
                <img className="product-image" src={item.image} alt={item.name} loading="lazy" />
              )}
              <h3>{item.name}</h3>
              <p className="muted">{item.description}</p>
              <p className="notes">{item.notes}</p>
              <div className="card-footer">
                <span>${item.price}</span>
                <button
                  type="button"
                  className="btn small primary"
                  onClick={() => addToCart(item)}
                >
                  Add to cart
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <aside className="cart-preview">
        <div>
          <p className="eyebrow">Cart snapshot</p>
          {cart.length === 0 ? (
            <p className="muted">No items yet. Add a tea or tool to begin.</p>
          ) : (
            <ul className="mini-cart">
              {cart.map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <span className="muted">
                    {item.quantity} × ${item.price}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="cart-preview-footer">
          <div>
            <p className="muted">Subtotal</p>
            <p className="eyebrow">${cartTotal.toFixed(2)}</p>
          </div>
          <div className="chip-row">
            <span className="pill solid">Member perks</span>
            <span className="pill ghost">Pickup & shipping</span>
          </div>
        </div>
      </aside>
    </div>
  )
}

export default Retail
