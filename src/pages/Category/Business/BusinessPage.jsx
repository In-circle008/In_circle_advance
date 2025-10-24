import React, { useState } from "react";
import styles from "./list.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { FaInstagram, FaFacebook, FaWifi, FaPhoneAlt } from "react-icons/fa";
import {} from "swiper/modules";
import { FaTimes } from "react-icons/fa";
import { X } from "lucide-react";
const vouchers = [
  {
    id: 1,
    img: "/image copy.png",
    title: "Polo Republica Kid's Contrast Neck Tee Shirt",
    rating: 4.8,
    reviews: 500,
    price: 599,
    oldPrice: 1900,
  },
  {
    id: 2,
    img: "/image copy 2.png",
    title: "Polo Republica Kid's Contrast Neck Tee Shirt",
    rating: 4.8,
    reviews: 500,
    price: 599,
    oldPrice: 1900,
  },
  {
    id: 3,
    img: "/image copy 3.png",
    title: "Polo Republica Kid's Contrast Neck Tee Shirt",
    rating: 4.8,
    reviews: 500,
    price: 599,
    oldPrice: 1900,
  },
  {
    id: 4,
    img: "/image copy 4.png",
    title: "Polo Republica Kid's Contrast Neck Tee Shirt",
    rating: 4.8,
    reviews: 500,
    price: 599,
    oldPrice: 1900,
  },
];

// Pagination helper
const ITEMS_PER_PAGE = 4;

const BusinessProfile = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState("Fri 13");
  const [selectedStaff, setSelectedStaff] = useState("Ali");
  const [selectedSession, setSelectedSession] = useState("Evening");
  const [selectedTime, setSelectedTime] = useState("2:45 PM");

  const dates = [
    { day: "Fri", date: "13" },
    { day: "Sat", date: "14" },
    { day: "Sun", date: "15" },
    { day: "Mon", date: "16" },
    { day: "Tue", date: "17" },
    { day: "Wed", date: "18" },
  ];
  const staff = ["Ali", "Ahmad", "Bilal"];
  const sessions = ["Morning", "Evening", "Afternoon"];
  const times = ["2:45 PM", "2:45 PM", "2:45 PM", "2:45 PM"];

  const [page, setPage] = useState(1);
  const totalPages = 5; // Dummy value (update when using API)

  const business = {
    name: "Al Faisal Mall",
    address: "67252 Kub Manor",
    phone: "819.933.8576 x876",
    timings: "Monday 9am-12pm",
    reviews: "4.5 (1,200 reviews)",
  };

  const products = [
    {
      id: 1,
      img: "/image copy.png",
      title: "Polo Republica Kid's Contrast Neck Tee Shirt",
      rating: 4.8,
      reviews: 500,
      price: 999,
      oldPrice: 4000,
      discount: "67%",
    },
    {
      id: 2,
      img: "/image copy 2.png",
      title: "Polo Republica Kid's Contrast Neck Tee Shirt",
      rating: 4.8,
      reviews: 500,
      price: 999,
      oldPrice: 4000,
      discount: "67%",
    },
    {
      id: 3,
      img: "/image copy 3.png",
      title: "Polo Republica Kid's Contrast Neck Tee Shirt",
      rating: 4.8,
      reviews: 500,
      price: 999,
      oldPrice: 4000,
      discount: "67%",
    },
    {
      id: 4,
      img: "/image copy 4.png",
      title: "Polo Republica Kid's Contrast Neck Tee Shirt",
      rating: 4.8,
      reviews: 500,
      price: 999,
      oldPrice: 4000,
      discount: "67%",
    },
  ];

  // Dummy reviews (replace with API later)
  const reviews = [
    {
      id: 1,
      name: "Alexandria R.",
      comment: "Great service!",
      rating: 5,
    },
    {
      id: 2,
      name: "Benedict T.",
      comment: "Highly recommend!",
      rating: 5,
    },
    {
      id: 3,
      name: "Cassandra L.",
      comment: "Nice fabric, worth it!",
      rating: 4,
    },
  ];

  const averageRating = 4.5;
  const totalReviews = 434;
  const ratingDistribution = { 5: 82, 4: 10, 3: 4, 2: 1, 1: 3 };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-400 mb-3">
        Home / Shopping & retail /{" "}
        <span className="text-gray-600">{business.name}</span>
      </p>

      <div className="mb-6">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{
            clickable: true,
            renderBullet: (index, className) => {
              if (index === 0) {
                return `<span class="${className} custom-bullet-dash"></span>`;
              }
              return `<span class="${className} custom-bullet-dot"></span>`;
            },
          }}
          autoplay={{
            delay: 3000, // 3 seconds per slide
            disableOnInteraction: false,
          }}
          loop={true} // makes it continuous
          className="rounded-lg shadow-sm"
        >
          <SwiperSlide>
            <img
              src="/image.png"
              alt="Banner 1"
              className="w-full h-[700px] object-cover rounded-lg"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/image.png"
              alt="Banner 2"
              className="w-full h-[700px] object-cover rounded-lg"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="/image.png"
              alt="Banner 3"
              className="w-full h-[700px] object-cover rounded-lg"
            />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Business Info Card */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={styles.badge}>Supplier</span>
          <span className={styles.badge}>⭐ {business.reviews}</span>
          <span className={styles.badge}>🚚 Delivery (Yes)</span>
          <span className={styles.badge}>🎁 Offerings (24)</span>
          <span className={styles.badge}>❤️ Favorites (11)</span>
          <span className={styles.badge}>👥 Followers (1.1k)</span>
        </div>

        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Business Information
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 mb-6">
          <div className="flex items-center">
            <i className="bi bi-person-fill text-primary mr-2"></i>
            <span className="font-semibold text-gray-800">Name</span>
          </div>
          <div>{business.name}</div>

          <div className="flex items-center">
            <i className="bi bi-geo-alt-fill text-danger mr-2"></i>
            <span className="font-semibold text-gray-800">Address</span>
          </div>
          <div>{business.address}</div>

          <div className="flex items-center">
            <i className="bi bi-telephone-fill text-success mr-2"></i>
            <span className="font-semibold text-gray-800">Phone no</span>
          </div>
          <div>{business.phone}</div>

          <div className="flex items-center">
            <i className="bi bi-clock-fill text-warning mr-2"></i>
            <span className="font-semibold text-gray-800">Timings</span>
          </div>
          <div>
            <button className={styles.dropdownBtn}>{business.timings} ⌄</button>
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-3 gap-3">
          <button className={styles.actionBtn}>📞 Call</button>
          <button className={styles.actionBtn}>💬 Chat</button>
          <button onClick={() => setIsOpen(true)} className={styles.actionBtn}>
            📅 Booking
          </button>
        </div>
      </div>
      {/* Popup */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
          <div
            className="bg-white rounded-lg shadow-2xl w-full max-w-2xl relative overflow-y-auto"
            style={{ maxHeight: "calc(100vh - 50px)" }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500 z-10"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="text-center py-5 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">January 2025</h2>
            </div>

            <div className="p-6">
              {/* Dates Row */}
              <div className="flex justify-center items-center gap-2 mb-6">
                <button className="text-gray-400 hover:text-gray-600 px-2">
                  <span className="text-xl">&lt;</span>
                </button>
                {dates.map((d) => (
                  <button
                    key={d.date}
                    onClick={() => setSelectedDate(`${d.day} ${d.date}`)}
                    className={`flex flex-col items-center px-4 py-2 transition-all ${
                      selectedDate === `${d.day} ${d.date}`
                        ? "text-white border-transparent"
                        : "bg-white text-gray-600 border-gray-300 hover:border-gray-400"
                    }`}
                    style={
                      selectedDate === `${d.day} ${d.date}`
                        ? { borderRadius: "8px", background: "#003C4E" }
                        : { borderRadius: "8px", border: "1px solid #d1d5db" }
                    }
                  >
                    <span className="text-xs font-medium">{d.day}</span>
                    <span className="text-lg font-bold">{d.date}</span>
                  </button>
                ))}
                <button className="text-gray-400 hover:text-gray-600 px-2">
                  <span className="text-xl">&gt;</span>
                </button>
              </div>

              {/* Staff Section */}
              <div className="bg-gray-100 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-sm font-medium text-gray-700">
                    Available Staff
                  </span>
                  {staff.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedStaff(s)}
                      className={`px-6 py-2 font-medium transition-all ${
                        selectedStaff === s
                          ? "text-white"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      }`}
                      style={
                        selectedStaff === s
                          ? { borderRadius: "8px", background: "#003C4E" }
                          : { borderRadius: "8px" }
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sessions */}
              <div className="bg-gray-100 rounded-lg p-4 mb-6">
                <div className="flex justify-center gap-3">
                  {sessions.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSession(s)}
                      className={`px-8 py-2 rounded-md font-medium transition-all ${
                        selectedSession === s
                          ? "bg-white text-gray-900 border-2 border-gray-900"
                          : "bg-gray-200 text-gray-600 border-2 border-transparent hover:bg-gray-300"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Times */}
              <div className="flex justify-center items-center gap-3 mb-6">
                <button className="text-gray-400 hover:text-gray-600 px-2">
                  <span className="text-xl">&lt;</span>
                </button>
                {times.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedTime(t)}
                    className={`px-5 py-2 font-medium transition-all ${
                      selectedTime === t && i === 0
                        ? "text-white"
                        : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400"
                    }`}
                    style={
                      selectedTime === t && i === 0
                        ? { borderRadius: "8px", background: "#003C4E" }
                        : { borderRadius: "8px" }
                    }
                  >
                    {t}
                  </button>
                ))}
                <button className="text-gray-400 hover:text-gray-600 px-2">
                  <span className="text-xl">&gt;</span>
                </button>
              </div>

              {/* Selected Service Card */}
              <div className="bg-gray-100 rounded-lg p-5 mb-4 relative">
                <button className="absolute top-3 right-3 text-red-500 hover:text-red-600 bg-white rounded-full p-1">
                  <X size={16} />
                </button>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-800">Name</span>
                    <span className="text-gray-700">{selectedStaff}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-800">Charges</span>
                    <span className="text-gray-700">20,000pkr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-800">Note</span>
                    <span className="text-gray-500">-</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-800">
                      Selected Slot
                    </span>
                    <span className="text-gray-700">
                      Morning: 9:00pm-12:00am
                    </span>
                  </div>
                </div>
              </div>

              {/* Add Service Link */}
              <div className="mb-5">
                <button className="text-blue-500 hover:text-blue-600 text-sm font-medium flex items-center gap-1">
                  <span className="text-lg">+</span> Add another Service
                </button>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6 pb-5">
                <span className="text-base font-semibold text-gray-700">
                  Total:
                </span>
                <span className="text-2xl font-bold text-gray-900">
                  Rs 20,000
                </span>
              </div>

              {/* Book Button */}
              <div className="flex justify-center">
                <button
                  className="text-white px-12 py-3 font-medium text-base transition-colors hover:opacity-90"
                  style={{ borderRadius: "8px", background: "#003C4E" }}
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Tabs */}
      <div className="flex gap-6 border-b mb-6">
        <button className={`${styles.tab} ${styles.activeTab}`}>
          Offerings
        </button>
        <button className={styles.tab}>Feeds</button>
        <button className={styles.tab}>Reviews</button>
        <button className={styles.tab}>Vouchers</button>
        <button className={styles.tab}>Details</button>
      </div>

      {/* Offerings Grid */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Our Offerings</h3>
          <a href="#" className="text-blue-600 hover:underline">
            See all →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left big image */}
          <img
            src="/image4.png"
            alt="Offering"
            className="rounded-lg shadow-sm w-full h-full object-cover"
          />

          {/* Right side grid (2 + 1) */}
          <div className="grid grid-cols-2 gap-4">
            {/* Taller by ~30% */}
            <img
              src="/image5.png"
              alt="Offering"
              className="rounded-lg shadow-sm w-full object-cover aspect-[3/4]" // taller
            />

            <img
              src="/image6.png"
              alt="Offering"
              className="rounded-lg shadow-sm w-full object-cover aspect-[3/4]" // taller
            />

            {/* Shorter by ~30% */}
            <img
              src="/image7.png"
              alt="Offering"
              className="rounded-lg shadow-sm col-span-2 w-full object-contain aspect-[16/9] bg-[#f0eef9]" // shorter
            />
          </div>
        </div>
      </div>

      {/* Feeds Section */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Feeds</h2>
        <a href="#" className="text-sm text-blue-600 hover:underline">
          See all →
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-lg shadow-sm hover:shadow-md transition bg-white"
          >
            <div className="relative">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-72 object-cover rounded-t-lg"
              />
              <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                Save {p.discount}
              </span>
            </div>
            <div className="p-3">
              <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                {p.title}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                ⭐ {p.rating} ({p.reviews} reviews)
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="line-through text-gray-400 text-sm">
                  Rs {p.oldPrice}
                </span>
                <span className="text-pink-600 font-semibold">
                  Rs {p.price}
                </span>
              </div>
              <button className="w-full mt-3 py-2 text-sm border rounded-lg font-medium bg-white hover:bg-gray-50 transition">
                Quick View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Customer Reviews */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Customer Reviews
        </h2>

        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Average Rating */}
          <div>
            <p className="text-2xl font-bold text-gray-800">
              {averageRating} / 5.0
            </p>
            <div className="flex text-red-500 text-xl mb-1">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStarHalfAlt />
            </div>
            <p className="text-sm text-gray-500">{totalReviews} reviews</p>
          </div>

          {/* Rating Distribution */}
          <div className="flex-1 w-full">
            {Object.keys(ratingDistribution)
              .reverse()
              .map((star) => (
                <div key={star} className="flex items-center gap-2 mb-2">
                  <span className="text-sm w-4">{star}</span>
                  <div className="flex-1 bg-gray-200 rounded h-3">
                    <div
                      className="bg-red-400 h-3 rounded"
                      style={{ width: `${ratingDistribution[star]}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">
                    {ratingDistribution[star]}%
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Reviews List */}
        <div className="mt-6 space-y-4">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="border-b pb-4 last:border-b-0 flex gap-3 items-start"
            >
              <div className="w-10 h-10 bg-gray-300 rounded-full">
                <img
                  className="rounded-full w-10 h-10"
                  src="image copy.png"
                  alt=""
                />
              </div>
              <div>
                <p className="font-medium text-gray-800">{r.name}</p>
                <div className="flex text-red-500 text-sm mb-1">
                  {Array.from({ length: 5 }).map((_, i) =>
                    i < r.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                  )}
                </div>
                <p className="text-gray-600 text-sm">{r.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-2">
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                page === i + 1
                  ? "bg-blue-700 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-200 text-gray-700">
            &gt;
          </button>
        </div>

        <a href="#" className="text-sm text-blue-600 hover:underline">
          See all →
        </a>
      </div>

      {/* Vouchers Section */}
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Vouchers</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {vouchers.map((v) => (
          <div
            key={v.id}
            className="border rounded-lg shadow-sm hover:shadow-md transition bg-white"
          >
            <img
              src={v.img}
              alt={v.title}
              className="w-full h-72 object-cover rounded-t-lg"
            />
            <div className="p-3">
              <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                {v.title}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                ⭐ {v.rating} ({v.reviews} reviews)
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="line-through text-gray-400 text-sm">
                  Rs {v.oldPrice}
                </span>
                <span className="text-pink-600 font-semibold">
                  Rs {v.price}
                </span>
              </div>
              <button className="w-full mt-3 py-2 text-sm border rounded-lg font-medium bg-white hover:bg-gray-50 transition">
                Quick View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Details Section */}
      <div className="mt-10">
        <h2 className={`${styles.h12} mb-6`}>Details</h2>
        <p className={`${styles.text12} mb-6`}>
          Lorem ipsum dolor sit amet consectetur. Quam sed felis eget magna
          convallis massa in tempus fermentum. Sagittis arcu eu aenean et elit
          sit urna tristique curabitur. Tempus libero ut euismod in viverra.
          Nisl amet aliquam justo convallis nullam auctor mauris vitae turpis.
          Fringilla vivamus id arcu sollicitudin tellus sollicitudin. Metus
          felis venenatis massa vestibulum risus arcu eu in.
        </p>

        {/* Map Section */}
        <div className="rounded-lg overflow-hidden shadow">
          <img
            src="/image copy 5.png"
            alt="Business Location"
            className="w-full h-64 object-cover"
          />
        </div>
      </div>

      {/* Header */}
      <div className={`mt-4`}>
        <h2 className={`${styles.h13} mb-2`}>CONTACT IN BUSINESS HOURS</h2>
      </div>

      {/* Phone Section */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <span className="text-gray-800 text-black font-semibold">Today</span>
        </div>

        <p className="text-gray-700 font-semibold text-black">
          09:00 AM TO 08:00 PM
        </p>
      </div>
      {/* Phone Section */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <FaPhoneAlt className="text-blue-500 text-sm" />
          <span className="text-gray-800 text-black font-semibold">
            (+92) 337-011487
          </span>
        </div>
        <a
          href="tel:+92337011487"
          className="text-blue-500 text-xs font-medium hover:underline"
        >
          Call now
        </a>
      </div>

      {/* Social Media */}
      <div className="mb-6">
        <h3 className="text-gray-500 font-semibold text-black mb-2">
          Social Media and Share
        </h3>
        <div className="flex space-x-8">
          <a
            href="#"
            className="flex flex-col items-center text-gray-600 hover:text-pink-500"
          >
            <FaInstagram size={28} />
            <span className="text-black font-semibold">Instagram</span>
          </a>
          <a
            href="#"
            className="flex flex-col items-center text-gray-600 hover:text-blue-600"
          >
            <FaFacebook size={28} />
            <span className="text-black font-semibold">Facebook</span>
          </a>
        </div>
      </div>

      {/* Venue Amenities */}
      <div className="mb-6">
        <h3 className="text-black font-semibold  mb-2">Venue Amenities</h3>
        <div className="flex space-x-[90px]">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <FaWifi size={20} className="text-gray-700" />
              <span className="text-black font-semibold">Wifi</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Links */}
      <div className="flex justify-between text-xs text-gray-500 border-t pt-2">
        <a href="#" className="hover:underline">
          Payment and Cancellation Policy
        </a>
        <a href="#" className="hover:underline">
          Report
        </a>
      </div>
    </div>
  );
};

export default BusinessProfile;
