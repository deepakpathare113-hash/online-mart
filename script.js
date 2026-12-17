const { createElement: h, useEffect, useMemo, useState } = React;

const products = [
  { id: 1, name: "Studio Wireless Headphones", category: "Electronics", price: 2499, old: 3299, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85", color: "#e8eee2" },
  { id: 2, name: "Everyday Canvas Sneakers", category: "Fashion", price: 1899, old: 2399, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85", color: "#f1e8dc" },
  { id: 3, name: "Minimal Ceramic Vase", category: "Home", price: 799, old: 999, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85", color: "#eee9df" },
  { id: 4, name: "Glow Hydrating Skincare Set", category: "Beauty", price: 1299, old: 1599, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85", color: "#f4e5e4" },
  { id: 5, name: "Smart Watch Active", category: "Electronics", price: 2999, old: 3799, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", color: "#e5e9ed" },
  { id: 6, name: "Classic Everyday Backpack", category: "Fashion", price: 1499, old: 1899, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", color: "#e9e5dc" },
  { id: 7, name: "Soft Knit Cushion Cover", category: "Home", price: 599, old: 799, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=85", color: "#eee8e1" },
  { id: 8, name: "Daily Care Beauty Kit", category: "Beauty", price: 999, old: 1299, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85", color: "#e9eee2" },
  { id: 9, name: "Organic Bananas", category: "Grocery", price: 59, old: 75, unit: "1 dozen", badge: "Fresh", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=85", color: "#f4edcf" },
  { id: 10, name: "Farm Fresh Avocados", category: "Grocery", price: 149, old: 189, unit: "2 pieces", badge: "Fresh", image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=900&q=85", color: "#e6eddc" },
  { id: 11, name: "Sweet Cherry Tomatoes", category: "Grocery", price: 79, old: 99, unit: "250 g", badge: "Fresh", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=85", color: "#f2e3dc" },
  { id: 12, name: "Farm Fresh Whole Milk", category: "Grocery", price: 68, old: 76, unit: "1 litre", badge: "Fresh", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=85", color: "#e5edf1" },
  { id: 13, name: "Free Range Brown Eggs", category: "Grocery", price: 110, old: 129, unit: "6 pieces", badge: "Fresh", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=900&q=85", color: "#eee6d9" },
  { id: 14, name: "Artisan Wholegrain Bread", category: "Grocery", price: 95, old: 120, unit: "400 g", badge: "Fresh", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85", color: "#eee3d5" },
  { id: 15, name: "Premium Basmati Rice", category: "Grocery", price: 229, old: 269, unit: "1 kg", badge: "Pantry pick", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85", color: "#eee9df" },
  { id: 16, name: "Wildflower Honey", category: "Grocery", price: 189, old: 229, unit: "250 g", badge: "Pantry pick", image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=900&q=85", color: "#f2e6ce" },
  { id: 17, name: "Everyday Yoga Mat", category: "Sports", price: 899, old: 1199, image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=900&q=85", color: "#e5ebe3" },
  { id: 18, name: "Insulated Steel Water Bottle", category: "Sports", price: 499, old: 699, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85", color: "#e4e9e8" },
  { id: 19, name: "The Little Book of Calm", category: "Books", price: 349, old: 499, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85", color: "#ece6db" },
  { id: 20, name: "Weekend Kitchen Recipes", category: "Books", price: 599, old: 799, image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=900&q=85", color: "#f0e5dc" },
  { id: 21, name: "Pour-Over Coffee Dripper", category: "Kitchen", price: 699, old: 899, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85", color: "#e9e5dc" },
  { id: 22, name: "Handmade Stoneware Mug", category: "Kitchen", price: 399, old: 549, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85", color: "#eee9df" },
  { id: 23, name: "Polarized Everyday Sunglasses", category: "Fashion", price: 799, old: 1099, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85", color: "#e5e5e1" },
  { id: 24, name: "Compact Bluetooth Speaker", category: "Electronics", price: 1599, old: 1999, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85", color: "#e2e8e5" },
  { id: 25, name: "Wooden Learning Blocks", category: "Toys", price: 649, old: 899, badge: "Bestseller", image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=900&q=85", color: "#e9e5d8" },
  { id: 26, name: "Creative Art Supplies Set", category: "Toys", price: 799, old: 1099, badge: "Creative pick", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85", color: "#eee5d9" },
  { id: 27, name: "Natural Pet Grooming Kit", category: "Pet Supplies", price: 549, old: 749, badge: "Pet favourite", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85", color: "#e7ecdf" },
  { id: 28, name: "Comfort Pet Bed", category: "Pet Supplies", price: 1199, old: 1499, badge: "Cozy", image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85", color: "#eee7dc" },
  { id: 29, name: "Wireless Keyboard and Mouse", category: "Office", price: 1299, old: 1699, badge: "Work essential", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85", color: "#e4e8e4" },
  { id: 30, name: "Minimal Desk Organizer", category: "Office", price: 449, old: 599, badge: "New", image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=900&q=85", color: "#e9e5dc" }
];

const categories = [
  ["All", "✦", "All products"],
  ["Grocery", "🥑", "Groceries"],
  ["Electronics", "◉", "Electronics"],
  ["Fashion", "◈", "Fashion"],
  ["Home", "⌂", "Home & living"],
  ["Beauty", "✧", "Beauty"],
  ["Sports", "⚽", "Sports"],
  ["Books", "▤", "Books"],
  ["Kitchen", "♨", "Kitchen"],
  ["Toys", "◆", "Toys"],
  ["Pet Supplies", "♢", "Pet supplies"],
  ["Office", "▣", "Office"]
];

function readSaved(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function Eyebrow({ children }) {
  return h("div", { className: "eyebrow" }, children);
}

function ProductCard({ product, saved, onToggleWish, onAdd }) {
  return h("article", { className: "product-card" },
    h("div", { className: "product-image", style: { backgroundColor: product.color } },
      h("img", { src: product.image, alt: product.name, loading: "lazy" }),
      h("span", { className: "product-badge" + (product.category === "Grocery" ? " fresh-badge" : "") }, product.badge || "Popular"),
      h("button", {
        className: "wish-btn" + (saved ? " saved" : ""),
        type: "button",
        onClick: () => onToggleWish(product.id),
        "aria-label": (saved ? "Remove " : "Add ") + product.name + " " + (saved ? "from" : "to") + " wishlist",
        "aria-pressed": saved
      }, saved ? "♥" : "♡")
    ),
    h("div", { className: "product-info" },
      h("div", { className: "product-category" }, product.category),
      h("h3", { className: "product-title" }, product.name),
      h("div", { className: "product-bottom" },
        h("div", { className: "price" }, money(product.price),
          product.unit && h("span", { className: "price-unit" }, " / " + product.unit),
          h("span", { className: "old-price" }, money(product.old))),
        h("button", { className: "add-btn", type: "button", onClick: () => onAdd(product.id) }, "+ Add")
      )
    )
  );
}

function OrderSteps() {
  return h("div", { className: "steps" },
    ["Placed", "Packed", "Shipped", "Delivered"].map((step, index) =>
      h("span", { key: step, className: index < 2 ? "step-done" : "" },
        h("i", null, index < 2 ? "✓" : "•"), step
      )
    )
  );
}

function DrawerItem({ product, quantity, onChangeQuantity, onRemove, onAdd }) {
  return h("div", { className: "drawer-item" },
    h("div", { className: "drawer-thumb", style: { backgroundColor: product.color } },
      h("img", { src: product.image, alt: "", loading: "lazy" })
    ),
    h("div", { className: "drawer-item-info" },
      h("strong", null, product.name),
      h("small", null, money(product.price), product.unit ? " / " + product.unit : ""),
      quantity
        ? h("div", { className: "qty-controls" },
            h("button", { type: "button", onClick: () => onChangeQuantity(product.id, -1), "aria-label": "Decrease quantity" }, "−"),
            h("span", null, quantity),
            h("button", { type: "button", onClick: () => onChangeQuantity(product.id, 1), "aria-label": "Increase quantity" }, "+")
          )
        : h("button", { className: "add-btn wishlist-add", type: "button", onClick: () => onAdd(product.id) }, "Add to cart")
    ),
    h("button", { className: "remove-btn", type: "button", onClick: () => onRemove(product.id) }, "Remove")
  );
}

function Drawer({ type, isOpen, cart, wishlist, subtotal, onClose, onChangeQuantity, onRemove, onAdd, onCheckout }) {
  const isCart = type === "cart";
  const items = isCart ? cart : wishlist.map(id => ({ id }));
  const itemCount = isCart ? cart.reduce((total, item) => total + item.qty, 0) : wishlist.length;
  const heading = isCart ? "Shopping cart" : "Your wishlist";

  return h(React.Fragment, null,
    isOpen && h("button", { className: "overlay", type: "button", onClick: onClose, "aria-label": "Close " + heading }),
    h("aside", {
      className: "drawer" + (isOpen ? " open" : ""),
      "aria-label": heading,
      "aria-hidden": !isOpen,
      "aria-modal": isOpen ? true : undefined,
      role: isOpen ? "dialog" : undefined
    },
      h("div", { className: "drawer-head" },
        h("div", null, h(Eyebrow, null, isCart ? "YOUR BAG" : "SAVED FOR LATER"), h("h2", null, heading)),
        h("button", { className: "close-btn", type: "button", onClick: onClose, "aria-label": "Close " + heading }, "×")
      ),
      h("div", { className: "drawer-items" },
        items.length
          ? items.map(item => {
              const product = products.find(candidate => candidate.id === item.id);
              return h(DrawerItem, {
                key: item.id,
                product,
                quantity: isCart ? item.qty : 0,
                onChangeQuantity,
                onRemove,
                onAdd
              });
            })
          : h("p", { className: "empty-state" }, isCart ? "Your cart is looking a little empty." : "Your wishlist is empty. Save something you love!")
      ),
      isCart && h("div", { className: "drawer-foot" },
        h("div", { className: "subtotal" }, h("span", null, "Subtotal"), h("strong", null, money(subtotal))),
        h("small", null, "Shipping and taxes calculated at checkout."),
        h("button", { className: "primary-btn full", type: "button", onClick: onCheckout }, "Continue to checkout →"),
        h("p", { className: "demo-note" }, "Demo checkout — no payment will be collected.")
      ),
      !isCart && h("div", { className: "drawer-summary" }, itemCount + (itemCount === 1 ? " saved item" : " saved items"))
    )
  );
}

function App() {
  const [cart, setCart] = useState(() => readSaved("om-cart", []));
  const [wishlist, setWishlist] = useState(() => readSaved("om-wishlist", []));
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [priceFilter, setPriceFilter] = useState("all");
  const [drawer, setDrawer] = useState(null);
  const [toast, setToast] = useState("");
  const [tracking, setTracking] = useState(null);

  useEffect(() => {
    localStorage.setItem("om-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("om-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2100);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const targets = document.querySelectorAll(".motion-reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(target => target.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, [category, search, priceFilter, sort]);

  useEffect(() => {
    if (!drawer) return undefined;
    const onKeyDown = event => {
      if (event.key === "Escape") setDrawer(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawer]);

  const visibleProducts = useMemo(() => {
    const list = products.filter(product =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (priceFilter === "all" ||
        (priceFilter === "under500" && product.price < 500) ||
        (priceFilter === "500to1000" && product.price >= 500 && product.price <= 1000) ||
        (priceFilter === "over1000" && product.price > 1000))
    );
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "discount") list.sort((a, b) =>
      ((b.old - b.price) / b.old) - ((a.old - a.price) / a.old)
    );
    return list;
  }, [category, search, sort, priceFilter]);

  const subtotal = cart.reduce((total, item) => {
    const product = products.find(candidate => candidate.id === item.id);
    return total + product.price * item.qty;
  }, 0);

  function addToCart(id) {
    setCart(current => {
      const item = current.find(entry => entry.id === id);
      return item
        ? current.map(entry => entry.id === id ? { ...entry, qty: entry.qty + 1 } : entry)
        : [...current, { id, qty: 1 }];
    });
    setToast("Added to your cart");
  }

  function toggleWishlist(id) {
    const removing = wishlist.includes(id);
    setWishlist(current => removing ? current.filter(itemId => itemId !== id) : [...current, id]);
    setToast(removing ? "Removed from wishlist" : "Saved to wishlist");
  }

  function changeQuantity(id, amount) {
    setCart(current => current
      .map(item => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter(item => item.qty > 0)
    );
  }

  function removeCartItem(id) {
    setCart(current => current.filter(item => item.id !== id));
  }

  function removeWishlistItem(id) {
    setWishlist(current => current.filter(itemId => itemId !== id));
    setToast("Removed from wishlist");
  }

  function checkout() {
    if (!cart.length) {
      setToast("Your cart is empty");
      return;
    }
    const orderId = "OM" + Math.floor(10000 + Math.random() * 90000);
    setCart([]);
    setDrawer(null);
    setTracking({ id: orderId, placed: true });
    window.setTimeout(() => document.getElementById("tracking").scrollIntoView({ behavior: "smooth" }), 0);
    setToast("Demo order created");
  }

  function trackOrder(event) {
    event.preventDefault();
    const orderId = event.currentTarget.elements.orderId.value.trim().toUpperCase();
    setTracking(/^OM\d{5}$/.test(orderId) ? { id: orderId, placed: false } : { error: true });
  }

  function subscribe(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setToast("Thanks for subscribing! (Demo)");
  }

  return h(React.Fragment, null,
    h("div", { className: "top-strip" }, "Free delivery on orders above ₹999 ", h("span", null, "•"), " Easy 7-day returns"),
    h("header", { className: "header" },
      h("a", { className: "brand", href: "#", "aria-label": "OnlineMart home" }, h("span", { className: "brand-mark" }, "O"), " Online", h("span", null, "Mart")),
      h("label", { className: "search-wrap" },
        h("span", { "aria-hidden": true }, "⌕"),
        h("input", { type: "search", placeholder: "Search for products, brands and more...", "aria-label": "Search products", value: search, onChange: event => setSearch(event.target.value) })
      ),
      h("nav", { className: "header-actions", "aria-label": "Shopping tools" },
        h("button", { className: "icon-btn account-btn", type: "button", onClick: () => setToast("Sign-in and account features are coming soon"), "aria-label": "Open account" }, "♙ ", h("small", null, "Account")),
        h("button", { className: "icon-btn", type: "button", onClick: () => setDrawer("wishlist"), "aria-label": "Open wishlist" }, "♡ ", h("small", null, "Wishlist"), h("b", null, wishlist.length)),
        h("button", { className: "icon-btn", type: "button", onClick: () => setDrawer("cart"), "aria-label": "Open shopping cart" }, "🛒 ", h("small", null, "Cart"), h("b", null, cart.reduce((total, item) => total + item.qty, 0)))
      )
    ),
    h("main", null,
      h("section", { className: "hero" },
        h("div", { className: "hero-copy" },
          h("div", { className: "eyebrow" }, h("span", { className: "dot" }), " THE EVERYDAY SHOPPING DESTINATION"),
          h("h1", null, "Good finds.", h("br"), h("em", null, "Great prices.")),
          h("p", null, "Discover the things you love, all in one place. A better way to shop starts here."),
          h("a", { className: "primary-btn", href: "#shop" }, "Explore collection ", h("span", null, "→")),
          h("div", { className: "hero-proof" },
            h("div", { className: "avatars" }, h("i", null, "✓"), h("i", null, "★"), h("i", null, "♡")),
            h("span", null, h("strong", null, "Simple shopping"), h("br"), "Made for your everyday")
          )
        ),
        h("div", { className: "hero-art" },
          h("div", { className: "hero-orbit orbit-one" }), h("div", { className: "hero-orbit orbit-two" }),
          h("div", { className: "hero-card card-back" }, "✦", h("small", null, "YOUR DAILY", h("br"), "ESSENTIALS")),
          h("div", { className: "hero-product" }, h("img", { src: products[0].image, alt: "Wireless headphones", fetchPriority: "high" })),
          h("div", { className: "floating-tag tag-top" }, "✨ Fresh picks"),
          h("div", { className: "floating-tag tag-bottom" }, "♡ Made for you")
        )
      ),
      h("section", { className: "benefits motion-reveal", "aria-label": "Shopping benefits" },
        [["↗", "Curated products", "Quality picks for every day"], ["♧", "Easy returns", "Shop with peace of mind"], ["◇", "Secure checkout", "A simple checkout experience"], ["⌁", "Order updates", "Follow your order journey"]]
          .map(([icon, title, caption]) => h("div", { key: title },
            h("span", null, icon), h("p", null, h("strong", null, title), h("small", null, caption))
          ))
      ),
      h("section", { className: "shop-section motion-reveal", id: "shop" },
        h("div", { className: "section-heading" },
          h("div", null, h(Eyebrow, null, "A LITTLE BIT OF EVERYTHING"), h("h2", null, "Shop by category")),
          h("p", null, "Find your next favourite.")
        ),
        h("div", { className: "category-row", "aria-label": "Product categories" },
          categories.map(([value, icon, label]) => h("button", {
            key: value, className: "category" + (category === value ? " active" : ""),
            type: "button", onClick: () => setCategory(value), "aria-pressed": category === value
          }, h("span", null, icon), label))
        ),
        h("div", { className: "section-heading product-heading" },
          h("div", null, h(Eyebrow, null, "HANDPICKED FOR YOU"), h("h2", null, category === "All" ? "Popular right now" : category === "Grocery" ? "Groceries" : category)),
          h("div", { className: "catalogue-controls" },
            h("label", null,
              h("span", { className: "visually-hidden" }, "Filter products by price"),
              h("select", { value: priceFilter, onChange: event => setPriceFilter(event.target.value), "aria-label": "Filter products by price" },
                h("option", { value: "all" }, "Price: All"),
                h("option", { value: "under500" }, "Under ₹500"),
                h("option", { value: "500to1000" }, "₹500 – ₹1,000"),
                h("option", { value: "over1000" }, "Over ₹1,000")
              )
            ),
            h("label", { className: "sort-label" },
              h("span", { className: "visually-hidden" }, "Sort products"),
              h("select", { value: sort, onChange: event => setSort(event.target.value), "aria-label": "Sort products" },
                h("option", { value: "featured" }, "Sort: Featured"),
                h("option", { value: "low" }, "Price: Low to high"),
                h("option", { value: "high" }, "Price: High to low"),
                h("option", { value: "discount" }, "Biggest discount")
              )
            )
          )
        ),
        h("div", { className: "product-grid" },
          visibleProducts.map(product => h(ProductCard, {
            key: product.id, product, saved: wishlist.includes(product.id),
            onToggleWish: toggleWishlist, onAdd: addToCart
          }))
        ),
        !visibleProducts.length && h("p", { className: "empty-state" }, "No products found. Try another search or category.")
      ),
      h("section", { className: "tracking-section motion-reveal", id: "tracking" },
        h("div", { className: "tracking-copy" },
          h(Eyebrow, null, "YOUR ORDER, YOUR WAY"),
          h("h2", null, "Where's your", h("br"), h("em", null, "package?")),
          h("p", null, "Enter your demo order ID to see an example of how order tracking works on OnlineMart.")
        ),
        h("form", { className: "track-form", onSubmit: trackOrder },
          h("label", { htmlFor: "orderId" }, "ORDER ID"),
          h("div", { className: "track-input" },
            h("input", { id: "orderId", name: "orderId", placeholder: "e.g. OM12345", required: true }),
            h("button", { className: "primary-btn", type: "submit" }, "Track order →")
          ),
          h("small", null, "Demo ID: OM12345"),
          tracking && h("div", { className: "tracking-result", role: "status" },
            tracking.error
              ? "We couldn't find that demo order. Try OM12345."
              : h(React.Fragment, null,
                  h("strong", null, tracking.placed ? "Order " + tracking.id + " placed successfully! (Demo)" : "Order " + tracking.id + " · Demo tracking status"),
                  h(OrderSteps)
                )
          )
        )
      ),
      h("section", { className: "newsletter motion-reveal" },
        h("div", null, h(Eyebrow, null, "THE GOOD STUFF, FIRST"), h("h2", null, "A little joy in your inbox."), h("p", null, "Get updates on new arrivals and special offers.")),
        h("form", { onSubmit: subscribe },
          h("label", { className: "visually-hidden", htmlFor: "newsletterEmail" }, "Your email address"),
          h("input", { id: "newsletterEmail", type: "email", placeholder: "Your email address", required: true }),
          h("button", { className: "primary-btn", type: "submit" }, "Sign me up →")
        )
      )
    ),
    h("footer", null,
      h("a", { className: "brand", href: "#", "aria-label": "OnlineMart home" }, h("span", { className: "brand-mark" }, "O"), " Online", h("span", null, "Mart")),
      h("p", null, "Shopping made a little simpler. © ", new Date().getFullYear(), " OnlineMart."),
      h("div", null, h("a", { href: "#shop" }, "Shop"), h("a", { href: "#tracking" }, "Track order"))
    ),
    h(Drawer, {
      type: drawer, isOpen: Boolean(drawer), cart,
      wishlist, subtotal,
      onClose: () => setDrawer(null),
      onChangeQuantity: changeQuantity,
      onRemove: drawer === "cart" ? removeCartItem : removeWishlistItem,
      onAdd: addToCart, onCheckout: checkout
    }),
    h("div", { className: "toast" + (toast ? " show" : ""), role: "status", "aria-live": "polite" }, toast)
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
