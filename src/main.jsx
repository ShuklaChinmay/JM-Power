import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  useSearchParams,
  useLocation,
} from "react-router-dom";
import { ShoppingCart, Heart, Zap, Menu, Search } from "lucide-react";
import { company, categories, products } from "./data";
import "./index.css";

const load = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k)) || {};
  } catch {
    return {};
  }
};
function useStored(key) {
  const [v, set] = useState(() => load(key));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }, [key, v]);
  return [v, set];
}
const Store = React.createContext();
const use = () => React.useContext(Store);
const Wrap = ({ children, className = "" }) => (
  <div className={"mx-auto max-w-6xl px-4 py-10 " + className}>{children}</div>
);
const H = ({ children }) => (
  <h2 className="mb-6 text-2xl font-extrabold">{children}</h2>
);
const Art = () => (
  <div
    aria-hidden
    className="grid h-36 place-items-center rounded-md bg-mint text-navy"
  >
    <Zap size={40} />
  </div>
);

function Card({ p }) {
  const { add, wish, toggle } = use();
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-3">
      <Art />
      <p className="mt-3 text-sm text-muted">{p.category}</p>
      <h3 className="font-extrabold">{p.name}</h3>
      <p className="text-sm">Model: {p.model}</p>
      <p className="my-2 font-semibold">Request a Quote</p>
      <div className="flex items-center gap-3">
        <button className="btn text-sm" onClick={() => add(p.id)}>
          Add to Cart
        </button>
        <Link className="text-sm underline" to={"/products/" + p.id}>
          View Details
        </Link>
        <button
          aria-label={"Wishlist " + p.name}
          aria-pressed={!!wish[p.id]}
          onClick={() => toggle(p.id)}
          className="ml-auto"
        >
          <Heart size={20} fill={wish[p.id] ? "#39B54A" : "none"} />
        </button>
      </div>
    </article>
  );
}
const Grid = ({ list }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {list.map((p) => (
      <Card key={p.id} p={p} />
    ))}
  </div>
);

function Home() {
  return (
    <>
      <section className="bg-navy text-white">
        <Wrap className="py-20">
          <h1 className="max-w-2xl text-4xl font-extrabold sm:text-6xl">
            Powering the Future of Electric Mobility
          </h1>
          <p className="my-6 max-w-xl text-slate-300">
            Explore reliable EV charging solutions and essential components for
            electric two-wheelers and four-wheelers.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="btn" to="/products">
              Explore Products
            </Link>
            <Link
              className="rounded-md border border-white px-5 py-3 font-bold"
              to="/products?cat=AC EV Chargers"
            >
              Explore EV Chargers
            </Link>
          </div>
        </Wrap>
        <div className="h-1.5 bg-green" />
      </section>
      <Wrap>
        <H>Shop by category</H>
        <div className="grid gap-x-8 sm:grid-cols-2">
          {categories.map((c) => (
            <Link
              key={c}
              to={"/products?cat=" + encodeURIComponent(c)}
              className="border-b border-slate-300 py-4 font-bold hover:text-green"
            >
              {c}
            </Link>
          ))}
        </div>
      </Wrap>
      <Wrap>
        <H>Featured products</H>
        <Grid list={products.slice(0, 4)} />
      </Wrap>
      <Wrap>
        <H>Why choose JM POWER?</H>
        <ul className="grid gap-3 sm:grid-cols-3">
          {[
            "Reliable EV components",
            "Innovative charging solutions",
            "Quality-focused products",
            "Technical support",
            "Sustainable mobility",
            "B2B and B2C solutions",
          ].map((t) => (
            <li key={t} className="flex gap-2">
              <Zap className="text-green" />
              {t}
            </li>
          ))}
        </ul>
      </Wrap>
      <section className="bg-mint">
        <Wrap>
          <H>Looking for EV components for your business?</H>
          <p className="mb-4">
            Connect with JM POWER for bulk orders, technical enquiries, and EV
            charging solutions.
          </p>
          <Link to="/quote" className="btn">
            Request a Quote
          </Link>
        </Wrap>
      </section>
    </>
  );
}

function Products() {
  const [q, set] = useSearchParams();
  const cat = q.get("cat") || "",
    s = q.get("s") || "";
  const [sort, setSort] = useState("featured");
  const upd = (k, v) => {
    const n = new URLSearchParams(q);
    v ? n.set(k, v) : n.delete(k);
    set(n, { replace: true });
  };
  let list = products.filter(
    (p) =>
      (!cat || p.category === cat) &&
      (p.name + p.model + p.category + p.description)
        .toLowerCase()
        .includes(s.toLowerCase()),
  );
  if (sort === "az")
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <Wrap>
      <H>Products ({list.length})</H>
      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        <input
          className="field sm:col-span-2"
          aria-label="Search"
          placeholder="Search name, model or category"
          value={s}
          onChange={(e) => upd("s", e.target.value)}
        />
        <select
          className="field"
          aria-label="Category"
          value={cat}
          onChange={(e) => upd("cat", e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          className="field"
          aria-label="Sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="az">Name A–Z</option>
        </select>
      </div>
      {list.length ? (
        <Grid list={list} />
      ) : (
        <p>
          No products match.{" "}
          <button className="underline" onClick={() => set({})}>
            Clear filters
          </button>
        </p>
      )}
    </Wrap>
  );
}

function Details() {
  const { id } = useParams(),
    { add, toggle, wish } = use();
  const p = products.find((x) => x.id === id);
  if (!p) return <Missing />;
  return (
    <Wrap className="grid gap-8 md:grid-cols-2">
      <Art />
      <div>
        <h1 className="text-3xl font-extrabold">{p.name}</h1>
        <p className="my-3">{p.description}</p>
        <table className="my-4 w-full text-left">
          <tbody>
            {Object.entries({
              Model: p.model,
              Category: p.category,
              ...p.specs,
            }).map(([k, v]) => (
              <tr key={k} className="border-b">
                <th className="py-2">{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-wrap gap-3">
          <button className="btn" onClick={() => add(p.id)}>
            Add to Cart
          </button>
          <button className="underline" onClick={() => toggle(p.id)}>
            {wish[p.id] ? "Remove from wishlist" : "Add to Wishlist"}
          </button>
          <Link
            className="underline"
            to={"/quote?product=" + encodeURIComponent(p.name)}
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </Wrap>
  );
}

function Cart() {
  const { cart, setCart } = use();
  const items = products.filter((p) => cart[p.id]);
  const qty = (id, n) =>
    setCart((c) => {
      const x = { ...c };
      n > 0 ? (x[id] = n) : delete x[id];
      return x;
    });
  return (
    <Wrap>
      <H>Your cart</H>
      {!items.length ? (
        <p>
          Your cart is empty.{" "}
          <Link className="underline" to="/products">
            Browse products
          </Link>
        </p>
      ) : (
        <>
          {items.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center gap-4 border-b py-3"
            >
              <b className="mr-auto">{p.name}</b>
              <span>Quote only</span>
              <button
                aria-label="Decrease"
                className="px-3"
                onClick={() => cart[p.id] > 1 && qty(p.id, cart[p.id] - 1)}
              >
                −
              </button>
              {cart[p.id]}
              <button
                aria-label="Increase"
                className="px-3"
                onClick={() => qty(p.id, cart[p.id] + 1)}
              >
                +
              </button>
              <button
                className="underline"
                onClick={() => confirm("Remove this item?") && qty(p.id, 0)}
              >
                Remove
              </button>
            </div>
          ))}
          <div className="mt-6 flex gap-4">
            <Link
              className="btn"
              to={
                "/quote?product=" +
                encodeURIComponent(
                  items.map((p) => `${p.name} × ${cart[p.id]}`).join(", "),
                )
              }
            >
              Request quote for cart
            </Link>
            <button
              className="underline"
              onClick={() => confirm("Clear the cart?") && setCart({})}
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </Wrap>
  );
}

function Wishlist() {
  const { wish } = use();
  const list = products.filter((p) => wish[p.id]);
  return (
    <Wrap>
      <H>Wishlist</H>
      {list.length ? (
        <Grid list={list} />
      ) : (
        <p>
          Nothing saved yet.{" "}
          <Link className="underline" to="/products">
            Browse products
          </Link>
        </p>
      )}
    </Wrap>
  );
}

function Quote() {
  const [q] = useSearchParams();
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <Wrap>
        <H>Demo enquiry checked</H>
        <p>Nothing was transmitted. Connect a backend to receive enquiries.</p>
      </Wrap>
    );
  return (
    <Wrap className="max-w-2xl">
      <H>Request a quote</H>
      <p className="mb-4 text-muted">Demo form: enquiries are not sent.</p>
      <form
        className="grid gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        {[
          ["Full name", "text", 1],
          ["Company name", "text"],
          ["Email address", "email", 1],
          ["Phone number", "tel", 1],
          ["Product of interest", "text", 1, q.get("product")],
          ["Required quantity", "number", 1],
          ["Business type", "text"],
        ].map(([l, t, r, d]) => (
          <label key={l}>
            {l}
            <input
              className="field"
              type={t}
              required={!!r}
              min={1}
              defaultValue={d || ""}
            />
          </label>
        ))}
        <label>
          Message or technical requirements
          <textarea className="field" rows="4" />
        </label>
        <button className="btn">Check enquiry</button>
      </form>
    </Wrap>
  );
}

const About = () => (
  <Wrap>
    <H>About JM POWER</H>
    <p className="max-w-2xl">
      JM POWER focuses on delivering practical EV components and charging
      solutions for the growing electric mobility industry. Our goal is to
      support a cleaner, more efficient transportation ecosystem.
    </p>
  </Wrap>
);
const Contact = () => (
  <Wrap>
    <H>Contact us</H>
    {[company.email, company.phone, company.address, company.hours].map((x) => (
      <p key={x}>{x}</p>
    ))}
    <Link className="btn mt-4" to="/quote">
      Send an enquiry
    </Link>
  </Wrap>
);
const Missing = () => (
  <Wrap>
    <H>Page not found</H>
    <Link className="underline" to="/">
      Go home
    </Link>
  </Wrap>
);

function App() {
  const [cart, setCart] = useStored("jm-cart"),
    [wish, setWish] = useStored("jm-wish");
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);
  const store = {
    cart,
    setCart,
    wish,
    add: (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 })),
    toggle: (id) => setWish((w) => ({ ...w, [id]: !w[id] })),
  };
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  return (
    <Store.Provider value={store}>
      <p className="bg-green py-1 text-center text-sm font-bold text-navy">
        {company.announcement}
      </p>
      <header className="sticky top-0 z-10 bg-white shadow-sm">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
          <Link to="/" className="mr-auto flex items-center gap-2 text-xl font-extrabold text-navy">
            <img src="/images/logo.png" alt="" className="h-10 w-auto" />
            JM Power
          </Link>
          <div
            className={
              (open ? "flex" : "hidden") +
              " order-last w-full flex-col gap-3 md:order-none md:flex md:w-auto md:flex-row"
            }
          >
            {[
              ["/", "Home"],
              ["/products", "Products"],
              ["/about", "About Us"],
              ["/contact", "Contact Us"],
            ].map(([t, l]) => (
              <NavLink
                key={t}
                to={t}
                onClick={() => setOpen(false)}
                className={({ isActive }) => (isActive ? "font-extrabold" : "")}
              >
                {l}
              </NavLink>
            ))}
          </div>
          <Link to="/products" aria-label="Search">
            <Search />
          </Link>
          <Link to="/wishlist" aria-label="Wishlist">
            <Heart />
          </Link>
          <Link to="/cart" aria-label={`Cart, ${count} items`} className="flex">
            <ShoppingCart />
            <b>{count}</b>
          </Link>
          <button
            className="md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Menu />
          </button>
        </nav>
      </header>
      <main className="min-h-[60vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<Details />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <footer className="bg-navy text-white">
        <Wrap>
          <b>{company.name}</b>
          <p>{company.tagline}</p>
          <p className="text-slate-300">
            {company.email} | {company.phone}
          </p>
        </Wrap>
      </footer>
    </Store.Provider>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
