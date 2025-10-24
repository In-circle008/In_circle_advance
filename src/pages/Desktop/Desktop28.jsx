// src/pages/Desktop/CustomHomePage.jsx
import React, { useEffect, useRef, useState } from "react";

import styles from "./Desktop1.module.css"; // keep your wrapper styles if you want
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import "react-circular-progressbar/dist/styles.css"; // Import styles for the progress bar

const Pencil = ({ className = "", ...props }) => (
  <svg
    viewBox="0 0 23 23"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path
      d="M10 4.00023H3C2.46957 4.00023 1.96086 4.21094 1.58579 4.58601C1.21071 4.96109 1 5.46979 1 6.00023V20.0002C1 20.5307 1.21071 21.0394 1.58579 21.4144C1.96086 21.7895 2.46957 22.0002 3 22.0002H17C17.5304 22.0002 18.0391 21.7895 18.4142 21.4144C18.7893 21.0394 19 20.5307 19 20.0002V13.0002M17.5 2.50023C17.8978 2.1024 18.4374 1.87891 19 1.87891C19.5626 1.87891 20.1022 2.1024 20.5 2.50023C20.8978 2.89805 21.1213 3.43762 21.1213 4.00023C21.1213 4.56284 20.8978 5.1024 20.5 5.50023L11 15.0002L7 16.0002L8 12.0002L17.5 2.50023Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* --- little star icon for the black badge --- */
const Star = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3.8l2.3 4.7 5.2.8-3.8 3.7.9 5.2L12 16.9 7.4 18.2l.9-5.2-3.8-3.7 5.2-.8L12 3.8z"
      fill="#FFC107"
    />
  </svg>
);

/* --- Demo banner (replace src) --- */
const SALE_BANNER =
  "https://images.unsplash.com/photo-1627932368538-cd6a2ddac3f3?q=80&w=1600&auto=format&fit=crop";

/* --- Data for the 4 colored tiles --- */
const POPULAR_SERVICES = [
  {
    title: "QuickFix Repairs",
    color: "#F59E0B", // orange
    img: "/img4.svg",
  },
  {
    title: "Fitness Hub Gym",
    color: "#0EA5A4", // teal/green
    img: "/img5.svg",
  },
  {
    title: "City Pet Care",
    color: "#FF007F", // magenta/pink
    img: "/img6.svg",
  },
  {
    title: "City Car Rentals",
    color: "#007EA7", // blue
    img: "/img7.svg",
  },
];

export default function Desktop28() {
  const slides = [
    {
      alt: "Promo 1",
      url: "data:image/jpeg;base64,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",
    },
    {
      alt: "Promo 2",
      url: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1600&auto=format&fit=crop",
    },
    {
      alt: "Promo 3",
      url: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=1600&auto=format&fit=crop",
    },
  ];
  const categories = [
    {
      name: "Shopping & Retail",
      img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop",
      ring: "ring-teal-600",
    },
    {
      name: "Food & Drink",
      img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=600&auto=format&fit=crop",
      ring: "ring-orange-400",
    },
    {
      name: "Business Service",
      img: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=600&auto=format&fit=crop",
      ring: "ring-pink-500",
    },
    {
      name: "Healthcare & Beauty",
      img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
      ring: "ring-cyan-600",
    },
    {
      name: "Transport & Automobile",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop",
      ring: "ring-teal-700",
    },
    {
      name: "Property & Real Estate",
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=600&auto=format&fit=crop",
      ring: "ring-slate-800",
    },
    {
      name: "Healthcare & Beauty",
      img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
      ring: "ring-pink-300",
    },
    {
      name: "Shopping & Retail",
      img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop",
      ring: "ring-emerald-500",
    },
    {
      name: "Food & Drink",
      img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=600&auto=format&fit=crop",
      ring: "ring-sky-300",
    },
    {
      name: "Transport & Automobile",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop",
      ring: "ring-teal-700",
    },
    {
      name: "Shopping & Retail",
      img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop",
      ring: "ring-emerald-500",
    },
    {
      name: "Food & Drink",
      img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=600&auto=format&fit=crop",
      ring: "ring-sky-300",
    },
    {
      name: "Transport & Automobile",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop",
      ring: "ring-teal-700",
    },
    {
      name: "Property & Real Estate",
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=600&auto=format&fit=crop",
      ring: "ring-slate-800",
    },
    {
      name: "Healthcare & Beauty",
      img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
      ring: "ring-pink-300",
    },
    {
      name: "Shopping & Retail",
      img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop",
      ring: "ring-emerald-500",
    },
    {
      name: "Food & Drink",
      img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=600&auto=format&fit=crop",
      ring: "ring-sky-300",
    },
    {
      name: "Transport & Automobile",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop",
      ring: "ring-cyan-800",
    },
    {
      name: "Property & Real Estate",
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=600&auto=format&fit=crop",
      ring: "ring-slate-900",
    },
    {
      name: "Business Service",
      img: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=600&auto=format&fit=crop",
      ring: "ring-fuchsia-600",
    },
    {
      name: "Food & Drink",
      img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=600&auto=format&fit=crop",
      ring: "ring-sky-300",
    },
    {
      name: "Transport & Automobile",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600&auto=format&fit=crop",
      ring: "ring-cyan-800",
    },
    {
      name: "Property & Real Estate",
      img: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=600&auto=format&fit=crop",
      ring: "ring-slate-900",
    },
    {
      name: "Business Service",
      img: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=600&auto=format&fit=crop",
      ring: "ring-fuchsia-600",
    },
  ];

  const clothingCards = [
    { img: "https://i.ebayimg.com/images/g/8ZAAAOSw1C5laHYf/s-l500.jpg" },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOfZOUNPlQE88Ct6kuF6ZHVT5GRMbwjpry14GO9QsuNUKLWl03ORmCYEgvu1wTrl-TFWk&usqp=CAU",
    },
    {
      img: "https://media.gettyimages.com/id/2190842618/photo/taliban-security-personnel-gather-at-the-site-two-days-after-air-strikes-by-pakistan-in-the.jpg?s=612x612&w=gi&k=20&c=iB3CyuV70AdfPp1O3cLFjPtGLaz7x2iT3N3fDA5dyfc=",
    },
    {
      img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    },
  ];
  const eventCards = [
    {
      img: "https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=1200&auto=format&fit=crop",
      price: "$12.00",
    },
    {
      img: "https://images.unsplash.com/photo-1518600506278-4e8ef466b810?q=80&w=1200&auto=format&fit=crop",
      price: "$12.00",
    },
    {
      img: "https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=1200&auto=format&fit=crop",
      price: "$12.00",
    },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQvgC-HuVQpUUy6C10s79-ZLv8gcFy8e9h_w&s",
      price: "$1223235",
    },
  ];
  const [open, setOpen] = useState(false);
  const overlayRef = useRef(null);
  const [showAllCats, setShowAllCats] = useState(false);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close when clicking outside the dialog
  const onOverlayClick = (e) => {
    if (e.target === overlayRef.current) setOpen(false);
  };
  return (
    <div className={` bg-[#FFF] p-[40px] pt-[30px] pr-[80px]`}>
      {/* === Customers block === */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 p-2 mb-4"
        onClick={() => setOpen(true)}
      >
        {slides.map((s, i) => (
          <div
            key={i}
            className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-slate-200 shadow-sm"
          >
            <img
              src={s.url}
              alt={s.alt}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* All Categories */}
      {/* <section className="space-y-4 mb-4">
        <SectionHeader title="All Categories" linkTo="/categories" />

        <div className="rounded-2xl bg-slate-100 p-6">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-8 gap-y-8">
            {categories.map((c, i) => (
              <CategoryBadge key={`${c.name}-${i}`} {...c} />
            ))}
          </div>
        </div>
      </section> */}

      {/* All Categories */}
      <section className="space-y-4 mb-4">
        <SectionHeader
          title="All Categories"
          // toggle expand/collapse from the header link
          onSeeAllClick={() => setShowAllCats((v) => !v)}
          isExpanded={showAllCats}
        />

        <div className="rounded-2xl bg-slate-100 p-6">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-x-8 gap-y-8">
            {(showAllCats ? categories : categories.slice(0, 12)).map(
              (c, i) => (
                <CategoryBadge key={`${c.name}-${i}`} {...c} />
              )
            )}
          </div>

          {/* Optional: a second toggle below the grid on small screens */}
          <div className="mt-4 text-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllCats((v) => !v)}
              className="inline-flex items-center gap-1 text-[13px] font-medium text-[#003C4E] hover:underline"
            >
              {showAllCats ? "Show less" : "See all"}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== CLOTHING ===== */}
      <section className="mt-6">
        <SectionHeader title="Clothing" linkTo="/clothing" />
        <div className="mt-3 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {clothingCards.map((c, i) => (
            <ListingCard key={`cl-${i}`} image={c.img} />
          ))}
        </div>
      </section>

      {/* ===== EVENTS ===== */}
      <section className="mt-10">
        <SectionHeader title="Events" linkTo="/events" />
        <div className="mt-3 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {eventCards.map((c, i) => (
            <ListingCard key={`ev-${i}`} image={c.img} price={c.price} />
          ))}
        </div>
      </section>

      <section className="mt-6">
        {/* Banner */}
        <div className="mb-8 d-flex justify-content-center my-5 py-4">
          <img
            src="/img3.jpg"
            alt="Sale banner"
            className="rounded-md shadow-sm"
            style={{ width: "600px", maxWidth: "100%", height: "auto" }}
          />
        </div>

        {/* Header */}
        <div className="mb-3 d-flex align-items-center justify-content-between">
          <h2 className={styles.homeHeading}>
            Popular Services &amp; Businesses
          </h2>
          <a
            href="#all"
            className={`${styles.seeAll} d-inline-flex align-items-center gap-1`}
          >
            See all <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        {/* Tiles (Bootstrap grid + Tailwind utilities) */}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {POPULAR_SERVICES.map((s, i) => (
            <div key={i} className="col">
              <ServiceTile {...s} />
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
      {open && (
        <div
          ref={overlayRef}
          onClick={onOverlayClick}
          className="fixed inset-0 z-[1000] bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          aria-modal="true"
          role="dialog"
          aria-labelledby="welcome-title"
        >
          <div
            className="
              relative w-full max-w-4xl
              rounded-2xl bg-white shadow-2xl
              p-6 sm:p-8
              ring-1 ring-black/5
              animate-[fadeIn_.18s_ease-out]
            "
          >
            {/* Close (✕) */}
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="
                absolute right-3 top-3 sm:right-4 sm:top-4
                inline-flex h-10 w-10 items-center justify-center
                rounded-full text-slate-600 hover:bg-slate-100 hover:text-slate-900
                focus:outline-none focus:ring-2 focus:ring-slate-300
              "
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {/* Heading */}
            <h1
              id="welcome-title"
              className="
                text-center text-[32px] sm:text-[40px]
                leading-[1.4] font-semibold tracking-[-0.02em]
              "
              style={{ color: "#1D1D1D", fontFamily: "Roboto, ui-sans-serif" }}
            >
              Welcome! 🎉 To get started, please verify yourself to complete
              your business registration. It only takes a moment!
            </h1>

            {/* Light panel with steps */}
            <div className="mt-6 sm:mt-8 rounded-2xl bg-slate-100 p-5 sm:p-7">
              <ul className="space-y-5">
                {[
                  "Complete your Profile",
                  "Profile Verification & Approval",
                  "Start Responding to customers",
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-4">
                    {/* soft circle bullet */}
                    <span className="mt-1 inline-block h-4 w-4 rounded-full bg-slate-300"></span>
                    <span
                      className="leading-8"
                      style={{
                        color: "#000",
                        fontFamily: "Poppins, ui-sans-serif",
                        fontSize: "30px",
                        fontWeight: 400,
                        lineHeight: "32px",
                      }}
                    >
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="
                  inline-flex items-center justify-center gap-2
                  rounded-full text-white text-[16px] font-medium
                "
                style={{
                  width: "335px",
                  padding: "14px 10px",
                  background: "#003C4E",
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tiny custom CSS for entrance animation (no framework conflict) */}
      <style>{`
        @keyframes fadeIn { 
          from { opacity: 0; transform: translateY(6px) scale(.98) } 
          to { opacity: 1; transform: translateY(0) scale(1) } 
        }
      `}</style>
    </div>
  );
}

/* === Individual tile === */
function ServiceTile({ title, color, img }) {
  // lighten toward white by `amt` (0..1) and set alpha for a soft panel
  const lightenColor = (hex, amt = 0.65, alpha = 0.92) => {
    try {
      let c = hex.replace("#", "");
      if (c.length === 3)
        c = c
          .split("")
          .map((ch) => ch + ch)
          .join(""); // #abc -> #aabbcc
      const num = parseInt(c, 16);
      const r = (num >> 16) & 255;
      const g = (num >> 8) & 255;
      const b = num & 255;
      // move each channel toward 255 by amt (e.g., 0.65 → much lighter)
      const lr = Math.round(r + (255 - r) * amt);
      const lg = Math.round(g + (255 - g) * amt);
      const lb = Math.round(b + (255 - b) * amt);
      return `rgba(${lr}, ${lg}, ${lb}, ${alpha})`;
    } catch {
      // if parsing fails, fall back to a soft white
      return "rgba(255,255,255,0.92)";
    }
  };

  const start = lightenColor(color, 0.65, 0.92); // adjust 0.50–0.75 to taste
  const innerBg = `linear-gradient(90deg, ${start} 0%, #ffffff 100%)`;

  return (
    <div
      className={`p-3 ${styles.serviceCard}`}
      style={{ background: color, borderRadius: 12 }}
    >
      <div className="my-2">
        <h3 className={`${styles.serviceTitle} mb-5`}>{title}</h3>
      </div>

      {/* Soft inner panel w/ artwork */}
      <div
        className={`${styles.serviceInner} p-3`}
        style={{ background: innerBg }}
      >
        <div className="aspect-[16/10] overflow-hidden rounded-[12px] bg-white/0">
          <img
            src={img}
            alt={title}
            className="h-full w-full object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

/* === Card component matching the screenshot === */
function ListingCard({
  image,
  store = "TrendyMart",
  location = "Market Square, Cityville",
  rating = 4.8,
  reviews = 500,
  distance = "2 km away",
  openNow = true,
  price, // only for Events; omit for Clothing
}) {
  return (
    <article className="overflow-hidden rounded-md border border-slate-200 bg-[#FFFFFF] shadow-[-2px_-2px_7px_rgba(0,0,0,0.25),2px_2px_7px_rgba(0,0,0,0.25)]">
      {/* image */}
      <div className="relative aspect-[1]">
        <img src={image} alt={store} className="h-full w-full object-cover" />
        <span className={styles.starBadge}>
          <Star />
        </span>
      </div>

      {/* body */}
      <div className="px-4 pb-4 pt-3">
        {/* row 1: (optional price) / store + open now */}
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            {price && <span className={styles.price}>{price}</span>}
            <span className={styles.cardTitle}>{store}</span>
          </div>
          {openNow && <span className={styles.openNow}>Open Now</span>}
        </div>

        {/* row 2: location */}
        <div className="mt-1 flex items-center justify-between">
          <p className={styles.cardMeta}>
            <span className="font-semibold">Location:</span> {location}
          </p>
        </div>

        {/* row 3: rating + distance */}
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {/* small yellow star */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              className="shrink-0"
            >
              <path
                d="M12 3.8l2.3 4.7 5.2.8-3.8 3.7.9 5.2L12 16.9 7.4 18.2l.9-5.2-3.8-3.7 5.2-.8L12 3.8z"
                fill="#FFC107"
              />
            </svg>
            <a href="#" className={styles.cardLinkBlue}>
              <span className="text-black">{rating} </span> ({reviews} reviews)
            </a>
          </div>
          <span className={styles.distance}>{distance}</span>
        </div>
      </div>
    </article>
  );
}
/* Header (uses your typography) */
// function SectionHeader({ title, linkTo = "#" }) {
//   return (
//     <div className="mb-1 flex items-center justify-between">
//       <h2 className={styles.homeHeading}>{title}</h2>
//       <Link
//         to={linkTo}
//         className="inline-flex items-center gap-1 text-[13px] font-medium text-[#003C4E] hover:underline"
//       >
//         See all <ChevronRight className="h-4 w-4" />
//       </Link>
//     </div>
//   );
// }

function SectionHeader({
  title,
  linkTo = "#",
  onSeeAllClick,
  isExpanded = false,
}) {
  return (
    <div className="mb-1 flex items-center justify-between">
      <h2 className={styles.homeHeading}>{title}</h2>

      {onSeeAllClick ? (
        <button
          type="button"
          onClick={onSeeAllClick}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#003C4E] hover:underline"
        >
          {isExpanded ? "Show less" : "See all"}{" "}
          <ChevronRight className="h-4 w-4" />
        </button>
      ) : (
        <Link
          to={linkTo}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#003C4E] hover:underline"
        >
          See all <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function CategoryBadge({ name, img, ring }) {
  return (
    <button className="group flex flex-col items-center gap-3">
      <div
        className={[
          "h-16 w-16 rounded-full p-1 bg-white shadow-sm ring-4",
          ring,
        ].join(" ")}
      >
        <img
          src={img}
          alt={name}
          className="h-full w-full rounded-full object-cover"
          loading="lazy"
        />
      </div>
      <span className="text-center text-sm font-medium text-slate-800 leading-tight">
        {name}
      </span>
    </button>
  );
}
