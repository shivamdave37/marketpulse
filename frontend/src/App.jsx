import { useEffect, useMemo, useState } from "react";
import { api } from "./api";
import { formatCurrency, formatDate } from "./utils";

const demoUsers = [
  { id: "user-alex", name: "Alex Johnson" },
  { id: "user-priya", name: "Priya Sharma" },
  { id: "user-noah", name: "Noah Carter" }
];

const initialAddress = { label: "", line1: "", line2: "", city: "", state: "", postalCode: "" };

export default function App() {
  const [selectedUser, setSelectedUser] = useState(demoUsers[0].id);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("featured");
  const [data, setData] = useState(null);
  const [activeAddressId, setActiveAddressId] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [addressForm, setAddressForm] = useState(initialAddress);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  async function loadHome() {
    setLoading(true);
    try {
      const nextData = await api.getHome(selectedUser, search, category, sort);
      setData(nextData);
      setActiveAddressId(nextData.customer.addresses[0]?.id || "");
      setCouponCode(nextData.coupons[0]?.code || "");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHome();
  }, [selectedUser, search, category, sort]);

  useEffect(() => {
    setSelectedProduct(null);
  }, [selectedUser]);

  useEffect(() => {
    if (!selectedProduct && data?.products?.[0]) {
      openProduct(data.products[0].id);
    }
  }, [data, selectedProduct]);

  const cartTotals = useMemo(() => {
    const cart = data?.customer?.cart || [];
    const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
    const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 149;
    const appliedCoupon = data?.coupons?.find((coupon) => coupon.code === couponCode);
    const discount =
      appliedCoupon && subtotal >= appliedCoupon.minimumOrderValue
        ? appliedCoupon.type === "percentage"
          ? Math.round((subtotal * appliedCoupon.value) / 100)
          : appliedCoupon.value
        : 0;
    return { subtotal, shipping, discount, total: Math.max(subtotal + shipping - discount, 0) };
  }, [couponCode, data]);

  async function mutate(action, successMessage) {
    try {
      await action();
      await loadHome();
      setMessage(successMessage);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function openProduct(productId) {
    try {
      const detail = await api.getProduct(selectedUser, productId);
      setSelectedProduct(detail);
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (loading && !data) {
    return <main className="shell"><section className="hero-card">Loading MarketPulse...</section></main>;
  }

  const customer = data?.customer;
  const products = data?.products || [];
  const wishlistIds = new Set((customer?.wishlist || []).map((item) => item.id));
  const cartMap = new Map((customer?.cart || []).map((item) => [item.productId, item.quantity]));

  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">MarketPulse</p>
          <h1>Smart deals, clean checkout, and a practical marketplace flow.</h1>
        </div>
        <div className="controls">
          <select value={selectedUser} onChange={(event) => setSelectedUser(event.target.value)}>
            {demoUsers.map((user) => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, brand, description" />
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {data?.categories?.filter((item) => !item.parentId).map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price low to high</option>
            <option value="price-desc">Price high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </header>

      <section className="hero-grid">
        <article className="hero-card">
          <p className="eyebrow">Marketplace-style storefront</p>
          <h2>Everything you outlined, tied together into one customer journey.</h2>
          <p>
            Browse products, switch demo users, manage wishlists, update cart quantities, save addresses,
            apply coupons, checkout, cancel orders, and request returns from a single integrated UI.
          </p>
          <div className="stats">
            <div><strong>{products.length}</strong><span>Live products</span></div>
            <div><strong>{customer?.orders?.length || 0}</strong><span>Orders</span></div>
            <div><strong>{customer?.wishlist?.length || 0}</strong><span>Wishlist items</span></div>
          </div>
        </article>
        <article className="side-card">
          <h3>Service highlights</h3>
          <ul className="plain-list">
            <li>Real-time search with sort and category filters</li>
            <li>Transactional checkout flow with stock protection</li>
            <li>PostgreSQL-ready search, partitions, and analytics</li>
            <li>Render and Netlify deployment configuration included</li>
          </ul>
          {message ? <p className="flash">{message}</p> : null}
        </article>
      </section>

      <section className="content-grid">
        <section className="catalog">
          <div className="section-head">
            <div>
              <p className="eyebrow">Catalog</p>
              <h2>Recommended for {customer?.profile?.name}</h2>
            </div>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <img src={product.image || product.image_url} alt={product.name} />
                <div className="badge-row">
                  <span>{product.badge}</span>
                  <button
                    className={wishlistIds.has(product.id) ? "wish active" : "wish"}
                    onClick={() => mutate(() => api.toggleWishlist(selectedUser, product.id), "Wishlist updated")}
                  >
                    {wishlistIds.has(product.id) ? "Saved" : "Wishlist"}
                  </button>
                </div>
                <h3>{product.name}</h3>
                <p className="muted">{product.brand}</p>
                <p>{product.description}</p>
                <div className="price-row">
                  <strong>{formatCurrency(product.price)}</strong>
                  <span>{formatCurrency(product.originalPrice || product.original_price)}</span>
                </div>
                <p className="accent">{product.deliveryMessage || product.delivery_message}</p>
                <div className="cta-row">
                  <button className="ghost" onClick={() => openProduct(product.id)}>View details</button>
                  <button
                    onClick={() =>
                      mutate(
                        () => api.updateCart(selectedUser, product.id, (cartMap.get(product.id) || 0) + 1),
                        "Item added to cart"
                      )
                    }
                  >
                    Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="sidebar">
          <section className="panel">
            <div className="section-head compact">
              <h3>Cart</h3>
              <span>{customer?.cart?.length || 0} items</span>
            </div>
            {(customer?.cart || []).map((item) => (
              <div className="mini-item" key={item.productId}>
                <div>
                  <strong>{item.product?.name || item.name}</strong>
                  <p>{formatCurrency(item.subtotal)}</p>
                </div>
                <div className="qty">
                  <button onClick={() => mutate(() => api.updateCart(selectedUser, item.productId, item.quantity - 1), "Cart updated")}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => mutate(() => api.updateCart(selectedUser, item.productId, item.quantity + 1), "Cart updated")}>+</button>
                </div>
              </div>
            ))}
            <div className="summary">
              <div><span>Subtotal</span><strong>{formatCurrency(cartTotals.subtotal)}</strong></div>
              <div><span>Shipping</span><strong>{formatCurrency(cartTotals.shipping)}</strong></div>
              <div><span>Discount</span><strong>-{formatCurrency(cartTotals.discount)}</strong></div>
              <div className="grand"><span>Total</span><strong>{formatCurrency(cartTotals.total)}</strong></div>
            </div>
            <select value={couponCode} onChange={(event) => setCouponCode(event.target.value)}>
              {data?.coupons?.map((coupon) => (
                <option key={coupon.code} value={coupon.code}>{coupon.code} - {coupon.description}</option>
              ))}
            </select>
            <select value={activeAddressId} onChange={(event) => setActiveAddressId(event.target.value)}>
              {(customer?.addresses || []).map((address) => (
                <option key={address.id} value={address.id}>{address.label} - {address.city}</option>
              ))}
            </select>
            <button
              className="primary"
              onClick={() =>
                mutate(
                  () => api.checkout(selectedUser, { addressId: activeAddressId, couponCode, paymentMethod: "UPI" }),
                  "Order placed successfully"
                )
              }
            >
              Checkout now
            </button>
          </section>

          <section className="panel">
            <div className="section-head compact">
              <h3>Addresses</h3>
              <span>{customer?.addresses?.length || 0} saved</span>
            </div>
            <div className="address-list">
              {(customer?.addresses || []).map((address) => (
                <div className="address-card" key={address.id}>
                  <strong>{address.label}</strong>
                  <p>{address.line1}, {address.line2}</p>
                  <p>{address.city}, {address.state} {address.postalCode || address.postal_code}</p>
                  <button onClick={() => mutate(() => api.deleteAddress(selectedUser, address.id), "Address removed")}>Delete</button>
                </div>
              ))}
            </div>
            <div className="form-grid">
              {Object.keys(initialAddress).map((key) => (
                <input
                  key={key}
                  value={addressForm[key]}
                  onChange={(event) => setAddressForm((current) => ({ ...current, [key]: event.target.value }))}
                  placeholder={key}
                />
              ))}
            </div>
            <button
              onClick={() =>
                mutate(async () => {
                  await api.addAddress(selectedUser, addressForm);
                  setAddressForm(initialAddress);
                }, "Address added")
              }
            >
              Add address
            </button>
          </section>
        </aside>
      </section>

      <section className="bottom-grid">
        <section className="panel">
          <div className="section-head compact">
            <h3>Product detail</h3>
            <span>{selectedProduct?.brand || "Select a product"}</span>
          </div>
          {selectedProduct ? (
            <div className="detail-layout">
              <img className="detail-image" src={selectedProduct.image || selectedProduct.image_url} alt={selectedProduct.name} />
              <div>
                <h2>{selectedProduct.name}</h2>
                <p className="muted">{selectedProduct.description}</p>
                <p className="accent">{selectedProduct.deliveryMessage || selectedProduct.delivery_message}</p>
                <div className="price-row detail-price">
                  <strong>{formatCurrency(selectedProduct.price)}</strong>
                  <span>{formatCurrency(selectedProduct.originalPrice || selectedProduct.original_price)}</span>
                </div>
                <div className="review-stack">
                  {(selectedProduct.reviews || []).map((review) => (
                    <div className="review-card" key={`${selectedProduct.id}-${review.author}`}>
                      <strong>{review.author}</strong>
                      <span>{review.rating}/5</span>
                      <p>{review.comment}</p>
                    </div>
                  ))}
                </div>
                <div className="related-row">
                  {(selectedProduct.related || []).map((item) => (
                    <button key={item.id} className="ghost" onClick={() => openProduct(item.id)}>
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </section>

        <section className="panel">
          <div className="section-head compact">
            <h3>Orders</h3>
            <span>History, cancellations, and returns</span>
          </div>
          {(customer?.orders || []).map((order) => (
            <article className="order-card" key={order.id}>
              <div>
                <strong>{order.id}</strong>
                <p>{formatDate(order.createdAt || order.created_at)} - {order.status}</p>
              </div>
              <div>
                <strong>{formatCurrency(order.total || order.total_amount)}</strong>
                <p>{order.paymentStatus || order.payment_status || "Paid"}</p>
              </div>
              <div className="order-actions">
                <button onClick={() => mutate(() => api.cancelOrder(selectedUser, order.id), "Order cancelled")}>Cancel</button>
                <button onClick={() => mutate(() => api.returnOrder(selectedUser, order.id), "Return requested")}>Return</button>
              </div>
            </article>
          ))}
        </section>

        <section className="panel">
          <div className="section-head compact">
            <h3>Analytics snapshot</h3>
            <span>Materialized-view style category summary</span>
          </div>
          {(data?.analytics || []).map((entry) => (
            <div className="analytics-row" key={entry.category}>
              <span>{entry.category}</span>
              <strong>{formatCurrency(entry.grossSales)}</strong>
            </div>
          ))}
        </section>
      </section>
    </main>
  );
}
