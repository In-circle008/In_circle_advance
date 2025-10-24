import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  Heart,
  MessageCircle,
  Phone,
  Grid,
  List,
} from "lucide-react";
import styles from "./list.module.css"; // <- your CSS module

const MOCK_RESULTS = [
  {
    id: 1,
    store:
      "14 Pcs Makeup Sponge Set,Beauty Sponges Blender with 4 Pcs Powder Puff and 4 Pcs Mini Make up Sponges Valentine's Day,Mother's Day for Women",
    image: "/img3.svg",
    location: "Market Square, Cityville",
    category: "Shopping and Retail",
    businessName: "Trendy Mart",
    rating: 4.8,
    reviews: 500,
    distance: "2 km away",
    openNow: true,
  },
  {
    id: 2,
    store:
      "14 Pcs Makeup Sponge Set,Beauty Sponges Blender with 4 Pcs Powder Puff and 4 Pcs Mini Make up Sponges Valentine's Day,Mother's Day for Women",
    image: "/img3.svg",
    location: "Market Square, Cityville",
    category: "Shopping and Retail",
    businessName: "Trendy Mart",
    rating: 4.8,
    reviews: 500,
    distance: "2 km away",
    openNow: true,
  },
  {
    id: 3,
    store:
      "14 Pcs Makeup Sponge Set,Beauty Sponges Blender with 4 Pcs Powder Puff and 4 Pcs Mini Make up Sponges Valentine's Day,Mother's Day for Women",
    image: "/img3.svg",
    location: "Market Square, Cityville",
    category: "Shopping and Retail",
    businessName: "Trendy Mart",
    rating: 4.8,
    reviews: 500,
    distance: "2 km away",
    openNow: true,
  },
  {
    id: 4,
    store:
      "14 Pcs Makeup Sponge Set,Beauty Sponges Blender with 4 Pcs Powder Puff and 4 Pcs Mini Make up Sponges Valentine's Day,Mother's Day for Women",
    image: "/img3.svg",
    location: "Market Square, Cityville",
    category: "Shopping and Retail",
    businessName: "Trendy Mart",
    rating: 4.8,
    reviews: 500,
    distance: "2 km away",
    openNow: true,
  },
  {
    id: 5,
    store:
      "14 Pcs Makeup Sponge Set,Beauty Sponges Blender with 4 Pcs Powder Puff and 4 Pcs Mini Make up Sponges Valentine's Day,Mother's Day for Women",
    image: "/img3.svg",
    location: "Market Square, Cityville",
    category: "Shopping and Retail",
    businessName: "Trendy Mart",
    rating: 4.8,
    reviews: 500,
    distance: "2 km away",
    openNow: true,
  },

  {
    id: 6,
    store:
      "14 Pcs Makeup Sponge Set,Beauty Sponges Blender with 4 Pcs Powder Puff and 4 Pcs Mini Make up Sponges Valentine's Day,Mother's Day for Women",
    image: "/img3.svg",
    location: "Market Square, Cityville",
    category: "Shopping and Retail",
    businessName: "Trendy Mart",
    rating: 4.8,
    reviews: 500,
    distance: "2 km away",
    openNow: true,
  },
];
const SELLER_TYPES = ["Retailer", "Manufacturer", "Wholesaler", "Supplier"];
const SORT_OPTIONS = [
  "Top Rated",
  "Active Now",
  "Offers Delivery",
  "Most Favorite",
  "Most Followed",
];
export default function ProductListing() {
  const [sellerType, setSellerType] = useState(SELLER_TYPES[0]);
  const [sortBy, setSortBy] = useState(SORT_OPTIONS[0]);
  // Prices
  const [minPrice, setMinPrice] = useState(1000);
  const [maxPrice, setMaxPrice] = useState(10000);

  // Distance (in km)
  const [minDistance, setMinDistance] = useState(2);
  const [maxDistance, setMaxDistance] = useState(6);
  const DIST_MIN = 1;
  const DIST_MAX = 100; // km (set your own)

  return (
    <div className="w-full bg-white">
      {/* breadcrumb */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 text-sm text-slate-500">
        <Link to="/" className="hover:underline">
          Home/Shopping and Retail/Supermarket & Hypermarkets/ Cosmetics/Makeup
          Sponge set
        </Link>
      </div>

      {/* page header */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-2 mb-4 flex items-center justify-between">
        <h1 className={styles.pageTitle}>Shopping &amp; Retail</h1>

        {/* view icons */}
        <div className="flex items-center gap-3 text-[#003C4E]">
          <button
            className="p-2 rounded hover:bg-slate-100"
            aria-label="List view"
          >
            <List className="h-5 w-5" />
          </button>
          <button
            className="p-2 rounded hover:bg-slate-100"
            aria-label="Grid view"
          >
            <Grid className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-12 gap-6">
          {/* ========= Sidebar ========= */}
          <aside className="col-span-12 md:col-span-3">
            {/* Sub Categories */}
            <Panel>
              <div className={styles.panelTitle}>Sub Categories</div>
              <ul className="mt-4 space-y-4">
                {[
                  "Home & Furniture",
                  "Fashion & Apparel",
                  "Beauty & Personal Care",
                  "Automotive",
                  "Food & Beverages",
                  "Health & Fitness",
                  "Education & Learning",
                ].map((t) => (
                  <li key={t} className={styles.sideLink}>
                    {t}
                  </li>
                ))}
              </ul>
            </Panel>

            {/* Location */}
            <Panel>
              <div className={styles.panelTitle}>Location</div>
              <div className="mt-3">
                <div className="relative">
                  <select
                    className={`form-select w-full pr-10 ${styles.sideSelect}`}
                  >
                    <option>Pakistan</option>
                    <option>UAE</option>
                    <option>UK</option>
                    <option>USA</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                </div>
              </div>
            </Panel>

            {/* Seller Type (accordion-like) */}
            <Panel>
              <div className={styles.panelTitle}>Seller Type</div>
              <div className="mt-3">
                <DropdownInline
                  value={sellerType}
                  onChange={setSellerType}
                  items={SELLER_TYPES}
                />
              </div>
            </Panel>

            {/* ---- Sort By ---- */}
            <Panel>
              <div className={styles.panelTitle}>Sort By</div>
              <div className="mt-3">
                <DropdownInline
                  value={sortBy}
                  onChange={setSortBy}
                  items={SORT_OPTIONS}
                />
              </div>
            </Panel>

            {/* ==== Filter by Price ==== */}
            <Panel>
              <div className={styles.panelTitle}>Filter by Price</div>

              <div className="mt-4 flex items-center gap-3">
                {/* Min price */}
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    value={minPrice}
                    onChange={(e) => setMinPrice(Number(e.target.value))}
                    className={styles.miniInput}
                    placeholder="1000"
                  />
                  <span className={styles.inputSuffix}>pkr</span>
                </div>

                <span className="text-[#003C4E] font-medium">To</span>

                {/* Max price */}
                <div className="relative">
                  <input
                    type="number"
                    min={0}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className={styles.miniInput}
                    placeholder="10,000"
                  />
                  <span className={styles.inputSuffix}>pkr</span>
                </div>
              </div>
            </Panel>

            {/* ==== Distance ==== */}
            {/* ==== Distance ==== */}
            <Panel>
              <div className={styles.panelTitle}>Distance</div>

              {/* inputs row */}
              <div className="mt-4 flex items-center gap-3">
                {/* From (km) */}
                <div className="relative">
                  <input
                    type="number"
                    min={DIST_MIN}
                    max={DIST_MAX}
                    value={minDistance}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isNaN(v)) return;
                      // allow typing freely but clamp onBlur; still keep under max instantly
                      setMinDistance(Math.min(v, maxDistance));
                    }}
                    onBlur={(e) => {
                      const v = clamp(
                        Number(e.target.value),
                        DIST_MIN,
                        DIST_MAX
                      );
                      setMinDistance(Math.min(v, maxDistance));
                    }}
                    className={styles.miniInput}
                    placeholder="2"
                  />
                  <span className={styles.inputSuffix}>km</span>
                </div>

                <span className="text-[#003C4E] font-medium">To</span>

                {/* To (km) */}
                <div className="relative">
                  <input
                    type="number"
                    min={DIST_MIN}
                    max={DIST_MAX}
                    value={maxDistance}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isNaN(v)) return;
                      setMaxDistance(Math.max(v, minDistance));
                    }}
                    onBlur={(e) => {
                      const v = clamp(
                        Number(e.target.value),
                        DIST_MIN,
                        DIST_MAX
                      );
                      setMaxDistance(Math.max(v, minDistance));
                    }}
                    className={styles.miniInput}
                    placeholder="6"
                  />
                  <span className={styles.inputSuffix}>km</span>
                </div>
              </div>

              {/* dual slider */}
              <div className="mt-5">
                <div className="relative">
                  {/* track */}
                  <div className={styles.sliderTrack} />

                  {/* left thumb */}
                  <input
                    type="range"
                    min={DIST_MIN}
                    max={DIST_MAX}
                    step="1"
                    value={minDistance}
                    onChange={(e) =>
                      setMinDistance(
                        Math.min(Number(e.target.value), maxDistance)
                      )
                    }
                    className={`${styles.range} absolute inset-x-0`}
                  />

                  {/* right thumb */}
                  <input
                    type="range"
                    min={DIST_MIN}
                    max={DIST_MAX}
                    step="1"
                    value={maxDistance}
                    onChange={(e) =>
                      setMaxDistance(
                        Math.max(Number(e.target.value), minDistance)
                      )
                    }
                    className={`${styles.range} absolute inset-x-0`}
                  />
                </div>
              </div>
            </Panel>
          </aside>

          {/* ========= Results ========= */}
          <main className="col-span-12 md:col-span-9 space-y-6">
            {MOCK_RESULTS.map((it) => (
              <ResultRow key={it.id} {...it} />
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}

function clamp(n, min, max) {
  if (Number.isNaN(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function Panel({ children }) {
  return (
    <div className="rounded-lg bg-[#F2F5F7] px-3 py-4 mb-4 border border-[#E5E7EB]">
      {children}
    </div>
  );
}

function ResultRow({
  image,
  store,
  businessName,
  location,
  category,
  rating,
  reviews,
  distance,
  openNow,
}) {
  return (
    <article className="rounded-lg border border-[#E5E7EB] shadow-sm">
      <div className="p-4 md:p-5">
        <div className="grid grid-cols-12 gap-4 items-center">
          {/* Image */}
          <div className="col-span-12 md:col-span-4">
            <div className="aspect-[16/9] md:aspect-[4/3] overflow-hidden rounded-md bg-slate-100">
              <img
                src={image}
                alt={store}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="col-span-12 md:col-span-8">
            <div className="flex items-start justify-between">
              <h3 className={styles.cardTitle}>{store}</h3>

              <button className="p-2 rounded-full hover:bg-slate-100 text-[#DC2626]">
                <Heart className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-1 text-[14px] text-[#475467]">
              <div>
                <span className="font-semibold text-[#2E2E2E]">
                  Business Name :
                </span>{" "}
                <span className="font-bold text-blue-600">{businessName}</span>
              </div>

              <div>
                <span className="font-semibold text-[#2E2E2E]">Location:</span>{" "}
                {location}
              </div>
              <div className="mt-1">
                <span className="font-semibold text-[#2E2E2E]">Category:</span>{" "}
                {category}
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-sm">
              <div className="flex items-center gap-1">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  className="text-[#FFC107]"
                >
                  <path
                    d="M12 3.8l2.3 4.7 5.2.8-3.8 3.7.9 5.2L12 16.9 7.4 18.2l.9-5.2-3.8-3.7 5.2-.8L12 3.8z"
                    fill="currentColor"
                  />
                </svg>
                <a href="#" className="text-[#2E90FA] hover:underline">
                  <span className="text-black">{rating}</span> ({reviews}{" "}
                  reviews)
                </a>
              </div>
              <div className="text-[#475467]">{distance}</div>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#16A34A]">
                {openNow ? "Open Now" : "Closed"}
              </span>

              <div className="flex items-center gap-3">
                <button
                  className="btn btn-outline-secondary rounded-md text-sm px-3 py-2"
                  type="button"
                >
                  View Details
                </button>

                <button
                  className={`rounded-md text-white text-sm ${styles.activeBtn}`}
                  type="button"
                >
                  <Phone className="h-4 w-4 mr-1" /> Call
                </button>

                <button
                  className={`rounded-md text-white text-sm ${styles.activeBtn}`}
                  type="button"
                >
                  <MessageCircle className="h-4 w-4 mr-1" /> Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function DropdownInline({ value, onChange, items }) {
  const [open, setOpen] = useState(true);
  const boxRef = useRef(null);
  useEffect(() => {
    function onDocClick(e) {
      if (!boxRef.current) return;
      if (!boxRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={boxRef} className={`relative ${styles.box}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={styles.head}
        aria-expanded={open}
      >
        <span className={styles.headValue}>{value}</span>
        <Chevron
          className={`${open ? "rotate-180" : ""} transition-transform`}
        />
      </button>

      {open && (
        <ul className={styles.inlineList} role="listbox">
          {items.map((item) => {
            const selected = item === value;
            return (
              <li key={item}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(item);
                    setOpen(false);
                  }}
                  className={selected ? styles.itemSelected : styles.item}
                >
                  {item}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Chevron({ className = "" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      className={`text-[#0A4C5D] ${className}`}
    >
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
