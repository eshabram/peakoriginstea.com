import { useStore } from '../context/StoreContext.jsx'

const Cart = () => {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart } = useStore()

  return (
    <div className="stack gap-lg">
      <header className="section-header">
        <p className="eyebrow">Cart</p>
        <h2>Your teas and tools.</h2>
        <p className="muted">Adjust quantities or continue browsing to add more.</p>
      </header>

      {cart.length === 0 ? (
        <div className="panel-card">
          <p className="muted">Your cart is empty. Add a tea to begin.</p>
        </div>
      ) : (
        <div className="panel-card">
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-line">
                <div>
                  <p className="cart-name">{item.name}</p>
                  <p className="muted">
                    {item.quantity} × ${item.price}
                  </p>
                </div>
                <div className="cart-actions">
                  <div className="qty-controls">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <div>
              <p className="muted">Subtotal</p>
              <p className="eyebrow">${cartTotal.toFixed(2)}</p>
            </div>
            <div className="chip-row">
              <span className="pill solid">Secure checkout</span>
              <span className="pill ghost">Shipping calculated next</span>
            </div>
          </div>
          <div className="cart-actions-row">
            <button type="button" className="btn ghost" onClick={clearCart}>
              Clear cart
            </button>
            <button type="button" className="btn primary">
              Proceed to checkout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
