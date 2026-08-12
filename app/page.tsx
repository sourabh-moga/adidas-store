const featuredProducts = [
  {
    name: "Ultraboost All-Terrain",
    price: "$220",
    rating: 4.9,
    reviews: 192,
    image:
      "https://images.unsplash.com/photo-1519741493311-d0a9742fa6db?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Adizero Prime X",
    price: "$180",
    rating: 4.8,
    reviews: 138,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "NMD Runner",
    price: "$150",
    rating: 4.7,
    reviews: 210,
    image:
      "https://images.unsplash.com/photo-1528701800489-20e887b3b9f5?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Superstar Heritage",
    price: "$120",
    rating: 4.6,
    reviews: 84,
    image:
      "https://images.unsplash.com/photo-1520722353173-12c7526b1cc4?auto=format&fit=crop&w=900&q=80",
  },
];

const navigation = ["Men", "Women", "Collections", "Sale"];

function ProductCard({ product }: { product: typeof featuredProducts[number] }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-transparent hover:bg-white/10">
      <div className="relative overflow-hidden bg-slate-950">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="space-y-3 p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Featured</p>
          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
            New
          </span>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">{product.name}</h3>
          <p className="mt-2 text-sm text-slate-300">Designed for comfort, speed, and premium street style.</p>
        </div>
        <div className="flex items-center justify-between gap-4 pt-4">
          <div>
            <p className="text-lg font-semibold text-white">{product.price}</p>
            <p className="text-sm text-slate-400">{product.reviews} reviews</p>
          </div>
          <div className="flex items-center gap-1 text-amber-300">
            {Array.from({ length: 5 }, (_, index) => (
              <span key={index} className={index < Math.round(product.rating) ? "opacity-100" : "opacity-40"}>
                ★
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Adidas</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Elevate every run with iconic sneakers.
            </h1>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
            {navigation.map((item) => (
              <a key={item} href="#" className="transition hover:text-white">
                {item}
              </a>
            ))}
            <a
              href="#products"
              className="ml-2 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Shop
            </a>
          </nav>
        </header>

        <section className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-300/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300 shadow-lg shadow-emerald-300/5">
              New drop
            </div>
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Premium performance</p>
              <h2 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Sporty design meets luxury comfort.
              </h2>
              <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                Discover the latest Adidas shoe collection built for runners, creators, and trendsetters. Every pair is engineered for motion with bold silhouettes and elevated materials.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#products"
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Shop Now
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 text-base font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                Explore Collection
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 shadow-[0_40px_120px_-40px_rgba(15,23,42,0.95)]">
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-emerald-400/20 to-transparent" />
            <div className="relative grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Featured</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">Ultra street-ready</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Lightweight support, sharp style, and responsive cushioning for every pace.
                </p>
                <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/5 px-4 py-3 text-sm text-slate-200">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Latest release
                </div>
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-5 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Performance</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">Engineered for speed</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Built to move with responsive cushioning and durable traction across urban terrain.
                </p>
                <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/5 px-4 py-3 text-sm text-slate-200">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Premium materials
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Featured sneakers</p>
              <h3 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
                Shop the premium lineup.
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-400 sm:text-right">
              Discover limited-edition silhouettes with bold colorways, superior comfort, and signature Adidas style.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>

        <footer className="mt-24 border-t border-white/10 py-10 text-sm text-slate-400">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-base font-semibold text-white">Adidas Shoes</p>
              <p className="mt-3 max-w-md leading-7 text-slate-400">
                Crafted for the modern athlete and sneaker enthusiast, our curated collection delivers performance-driven innovation with standout style.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href="#" className="transition hover:text-white">
                Help & Support
              </a>
              <a href="#" className="transition hover:text-white">
                Shipping
              </a>
              <a href="#" className="transition hover:text-white">
                Privacy
              </a>
              <a href="#" className="transition hover:text-white">
                Terms
              </a>
            </div>
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.35em] text-slate-500">
            &copy; 2026 Adidas Shoes. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
