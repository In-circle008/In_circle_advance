import { Outlet } from "react-router-dom";
import DesktopHeader from "../Header_Footer/DesktopHeader";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <DesktopHeader />

      <main className="flex-grow">
        <Outlet /> {/* This renders the current page */}
      </main>

      {/* Optional Footer */}

      <footer className="w-full bg-white">
        {/* ===== Download The App band ===== */}
        <section
          className="w-full"
          style={{ backgroundColor: "#168eb1" }} // teal-blue band
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12 md:py-16">
              {/* Left phones */}
              <div className="relative flex justify-center md:justify-start">
                <img
                  src="/mobile_pic.jpg"
                  alt="Phone mockups"
                  className="max-h-[320px] md:max-h-[380px] object-contain"
                />
              </div>

              {/* Right copy */}
              <div className="text-white">
                <h2 className="downloadHeading mb-4">Download The App</h2>
                <p className="downloadBody mb-6 max-w-[520px]">
                  Nec massa viverra eget feugiat pellentesque. Feugiat
                  adipiscing massa vitae auctor mi massa. Sodales libero viverra
                  cursus sed dui luctus nulla. In malesuada vulputate pharetra
                  ipsum orci.
                </p>

                <div className="flex items-center gap-3">
                  <a
                    href="#appstore"
                    className="inline-block"
                    aria-label="Download on the App Store"
                  >
                    <img
                      src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                      alt=""
                      className="h-12"
                    />
                  </a>
                  <a
                    href="#googleplay"
                    className="inline-block"
                    aria-label="Get it on Google Play"
                  >
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                      alt=""
                      className="h-12"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* thin separator like screenshot */}
        <div className="w-full h-[12px] bg-[#F2F4F7]" />

        {/* ===== Newsletter + logo row ===== */}
        <div className="mx-auto max-w-6xl px-2 sm:px-2 lg:px-2 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Brand */}
            <div className="flex items-center gap-2">
              {/* envelope-square icon */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="text-[#003C4E]"
              >
                <rect
                  x="3"
                  y="4"
                  width="18"
                  height="16"
                  rx="2"
                  ry="2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M4 6l8 6 8-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
              <span className="brandH4">In Circle</span>
            </div>

            {/* Newsletter input + button */}
            <form
              className="flex w-full md:w-auto items-stretch gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex items-center gap-2 flex-1 min-w-[280px] max-w-[420px] bg-white border border-[#D0D5DD] rounded-md px-3 py-2">
                {/* mail icon */}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="text-[#003C4E]"
                >
                  <path
                    d="M4 6h16v12H4z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M4 6l8 6 8-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <input
                  type="email"
                  placeholder="Enter your email to get the latest news..."
                  className="w-full outline-none placeholder:text-[#98A2B3] text-[#101828]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-md text-white font-medium"
                style={{ background: "#003C4E" }}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <hr className="mx-auto max-w-6xl border-[#E4E7EC]" />

        {/* ===== Links grid ===== */}
        <div className="mx-auto max-w-6xl px-2 sm:px-2 lg:px-2 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Col 1 */}
            <div>
              <h6 className="colH6 mb-4">Trending Search</h6>
              <ul className="space-y-4">
                {[
                  "Shopping & Retail",
                  "Food & Drink",
                  "Business Service",
                  "Healthcare & Beauty",
                ].map((t) => (
                  <li key={t} className="menuM">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 2 */}
            <div>
              <h6 className="colH6 mb-4">Popular Category</h6>
              <ul className="space-y-4">
                {[
                  "Transport & Automobile",
                  "Property & Real Estate",
                  "Business Service",
                  "Shopping & Retail",
                ].map((t) => (
                  <li key={t} className="menuM">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h6 className="colH6 mb-4">About Us</h6>
              <ul className="space-y-4">
                {["Contact Us", "Blog", "Privacy Policy", "Terms of Use"].map(
                  (t) => (
                    <li key={t} className="menuM">
                      {t}
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Col 4 */}
            <div className="flex flex-col gap-4">
              <h6 className="colH6">Column Four</h6>

              <div className="flex items-center gap-3">
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="App Store"
                  className="h-10"
                />
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Google Play"
                  className="h-10"
                />
              </div>

              <div className="mt-2">
                <div className="colH6 mb-3">Join Us</div>
                <div className="flex items-center gap-4 text-[#003C4E]">
                  <svg
                    width="20"
                    height="14"
                    viewBox="0 0 20 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.812 0.0171133H4.145C1.855 0.0171133 0 1.85211 0 4.11611V9.88411C0 12.1481 1.856 13.9841 4.145 13.9841H15.812C18.102 13.9841 19.957 12.1481 19.957 9.88411V4.11611C19.957 1.85211 18.101 0.0161133 15.812 0.0161133V0.0171133ZM13.009 7.28011L7.552 9.85511C7.51872 9.87114 7.48192 9.87848 7.44503 9.87647C7.40815 9.87445 7.37237 9.86313 7.34103 9.84357C7.3097 9.82401 7.28382 9.79684 7.2658 9.76459C7.24779 9.73234 7.23822 9.69605 7.238 9.65911V4.35011C7.23867 4.31299 7.24872 4.27663 7.26722 4.24444C7.28573 4.21224 7.31208 4.18526 7.34382 4.16599C7.37556 4.14673 7.41167 4.13581 7.44877 4.13425C7.48587 4.1327 7.52276 4.14057 7.556 4.15711L13.014 6.89211C13.0504 6.91024 13.0809 6.93826 13.102 6.97294C13.1232 7.00762 13.1341 7.04756 13.1336 7.08818C13.1331 7.1288 13.1211 7.16845 13.0991 7.20258C13.077 7.2367 13.0458 7.26392 13.009 7.28111V7.28011Z"
                      fill="#003C4E"
                    />
                  </svg>
                  <svg
                    width="10"
                    height="20"
                    viewBox="0 0 10 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.04623 3.865V6.613H0.0322266V9.973H2.04623V19.959H6.18023V9.974H8.95523C8.95523 9.974 9.21523 8.363 9.34123 6.601H6.19723V4.303C6.19723 3.96 6.64723 3.498 7.09323 3.498H9.34723V0H6.28323C1.94323 0 2.04623 3.363 2.04623 3.865Z"
                      fill="#003C4E"
                    />
                  </svg>
                  <svg
                    width="20"
                    height="17"
                    viewBox="0 0 20 17"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20 1.90692C19.2504 2.2343 18.4565 2.44896 17.644 2.54392C18.4968 2.04315 19.138 1.24903 19.448 0.30992C18.64 0.780248 17.7587 1.11152 16.841 1.28992C16.4545 0.885125 15.9897 0.563307 15.4748 0.344098C14.9598 0.124889 14.4056 0.0128852 13.846 0.0149198C11.58 0.0149198 9.743 1.82492 9.743 4.05492C9.743 4.37092 9.779 4.67992 9.849 4.97492C8.22358 4.89761 6.63212 4.48233 5.17617 3.75556C3.72022 3.02879 2.43176 2.0065 1.393 0.75392C1.02883 1.36832 0.837415 2.0697 0.839 2.78392C0.839697 3.45189 1.00683 4.10915 1.32529 4.69631C1.64375 5.28348 2.1035 5.78203 2.663 6.14692C2.01248 6.12592 1.37602 5.95225 0.805 5.63992V5.68992C0.805 7.64792 2.22 9.28092 4.095 9.65292C3.74261 9.74642 3.37958 9.79381 3.015 9.79392C2.75 9.79392 2.493 9.76892 2.242 9.71892C2.51008 10.5268 3.02311 11.2312 3.70982 11.7343C4.39653 12.2373 5.22284 12.514 6.074 12.5259C4.61407 13.6505 2.82182 14.258 0.979 14.2529C0.647 14.2529 0.321 14.2329 0 14.1969C1.88125 15.3876 4.06259 16.0182 6.289 16.0149C13.836 16.0149 17.962 9.85792 17.962 4.51892L17.948 3.99592C18.7529 3.42959 19.4481 2.72177 20 1.90692Z"
                      fill="#003C4E"
                    />
                  </svg>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M16.017 2H7.947C6.37015 2.00185 4.85844 2.62914 3.74353 3.74424C2.62862 4.85933 2.00159 6.37115 2 7.948L2 16.018C2.00185 17.5948 2.62914 19.1066 3.74424 20.2215C4.85933 21.3364 6.37115 21.9634 7.948 21.965H16.018C17.5948 21.9631 19.1066 21.3359 20.2215 20.2208C21.3364 19.1057 21.9634 17.5938 21.965 16.017V7.947C21.9631 6.37015 21.3359 4.85844 20.2208 3.74353C19.1057 2.62862 17.5938 2.00159 16.017 2V2ZM19.957 16.017C19.957 16.5344 19.8551 17.0468 19.6571 17.5248C19.4591 18.0028 19.1689 18.4371 18.803 18.803C18.4371 19.1689 18.0028 19.4591 17.5248 19.6571C17.0468 19.8551 16.5344 19.957 16.017 19.957H7.947C6.90222 19.9567 5.90032 19.5415 5.16165 18.8026C4.42297 18.0638 4.008 17.0618 4.008 16.017V7.947C4.00827 6.90222 4.42349 5.90032 5.16235 5.16165C5.90122 4.42297 6.90322 4.008 7.948 4.008H16.018C17.0628 4.00827 18.0647 4.42349 18.8034 5.16235C19.542 5.90122 19.957 6.90322 19.957 7.948V16.018V16.017Z"
                      fill="#003C4E"
                    />
                    <path
                      d="M11.9823 6.81909C10.6137 6.82121 9.30184 7.36588 8.33421 8.3337C7.36658 9.30152 6.82216 10.6135 6.82031 11.9821C6.8219 13.351 7.36634 14.6634 8.33421 15.6315C9.30209 16.5996 10.6144 17.1442 11.9833 17.1461C13.3524 17.1445 14.665 16.5999 15.6331 15.6318C16.6012 14.6637 17.1457 13.3512 17.1473 11.9821C17.1452 10.6132 16.6003 9.30098 15.632 8.33329C14.6637 7.3656 13.3512 6.82141 11.9823 6.82009V6.81909ZM11.9823 15.1381C11.1456 15.1381 10.3431 14.8057 9.75139 14.214C9.15971 13.6223 8.82731 12.8198 8.82731 11.9831C8.82731 11.1463 9.15971 10.3438 9.75139 9.75217C10.3431 9.16049 11.1456 8.82809 11.9823 8.82809C12.8191 8.82809 13.6216 9.16049 14.2132 9.75217C14.8049 10.3438 15.1373 11.1463 15.1373 11.9831C15.1373 12.8198 14.8049 13.6223 14.2132 14.214C13.6216 14.8057 12.8191 15.1381 11.9823 15.1381Z"
                      fill="#003C4E"
                    />
                    <path
                      d="M17.1559 8.09509C17.8391 8.09509 18.3929 7.54127 18.3929 6.85809C18.3929 6.17492 17.8391 5.62109 17.1559 5.62109C16.4728 5.62109 15.9189 6.17492 15.9189 6.85809C15.9189 7.54127 16.4728 8.09509 17.1559 8.09509Z"
                      fill="#003C4E"
                    />
                  </svg>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19.959 11.7189V19.0979H15.681V12.2129C15.681 10.4829 15.062 9.30288 13.514 9.30288C12.332 9.30288 11.628 10.0989 11.319 10.8679C11.206 11.1429 11.177 11.5259 11.177 11.9109V19.0979H6.897C6.897 19.0979 6.955 7.43788 6.897 6.22888H11.177V8.05288L11.149 8.09488H11.177V8.05288C11.745 7.17788 12.76 5.92688 15.033 5.92688C17.848 5.92688 19.959 7.76688 19.959 11.7189ZM2.421 0.0258789C0.958 0.0258789 0 0.985879 0 2.24888C0 3.48388 0.93 4.47288 2.365 4.47288H2.393C3.886 4.47288 4.813 3.48388 4.813 2.24888C4.787 0.985879 3.887 0.0258789 2.422 0.0258789H2.421ZM0.254 19.0979H4.532V6.22888H0.254V19.0979Z"
                      fill="#003C4E"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="mx-auto max-w-6xl border-[#E4E7EC]" />

        {/* ===== Copyright bar ===== */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 text-sm text-[#98A2B3]">
          CompanyName © 20XX. All rights reserved.
        </div>

        {/* Scoped custom CSS for Figma-exact typography */}
        <style>{`
        .downloadHeading{
          color:#FFF;
          font-family: Roboto, ui-sans-serif, system-ui;
          font-size:54px;
          font-style:normal;
          font-weight:700;
          line-height:110%;
          letter-spacing:0;
        }
        .downloadBody{
          color:#FFF;
          font-family: Roboto, ui-sans-serif, system-ui;
          font-size:18px;
          font-style:normal;
          font-weight:400;
          line-height:140%;
        }
        .brandH4{
          color:#003C4E;
          font-family: Roboto, ui-sans-serif, system-ui;
          font-size:24px;
          font-weight:700;
          line-height:110%;
        }
        .colH6{
          color:#003C4E;
          font-family: Roboto, ui-sans-serif, system-ui;
          font-size:18px;
          font-weight:700;
          line-height:110%;
        }
        .menuM{
          color: rgba(0,60,78,0.52);
          font-family: Roboto, ui-sans-serif, system-ui;
          font-size:16px;
          font-weight:500;
          line-height:100%;
        }
        @media (max-width: 640px){
          .downloadHeading{ font-size: 38px; }
        }
      `}</style>
      </footer>
    </div>
  );
};

export default MainLayout;
/* ---- Social icons (SVG, no extra deps) ---- */
function SocialIcon({ kind }) {
  const c = "#003C4E";
  switch (kind) {
    case "youtube":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M22 12s0-3.5-.45-5.12A3 3 0 0 0 19.43 4.8C17.8 4.36 12 4.36 12 4.36s-5.8 0-7.43.44A3 3 0 0 0 2.45 6.88C2 8.5 2 12 2 12s0 3.5.45 5.12a3 3 0 0 0 2.12 2.08C6.2 19.64 12 19.64 12 19.64s5.8 0 7.43-.44a3 3 0 0 0 2.12-2.08C22 15.5 22 12 22 12Z"
            stroke={c}
            strokeWidth="1.6"
          />
          <path d="M10 9.75v4.5L14.5 12 10 9.75Z" fill={c} />
        </svg>
      );
    case "facebook":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M14.5 8H13a2 2 0 0 0-2 2v2H8.5v2H11v6h2v-6h2l.5-2H13v-1.5a.5.5 0 0 1 .5-.5h1Z"
            fill={c}
          />
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="4"
            stroke={c}
            strokeWidth="1.5"
          />
        </svg>
      );
    case "twitter":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path
            d="M20 7.5c-.6.3-1.2.5-1.9.6.7-.4 1.1-1 1.3-1.8-.6.3-1.3.6-2 .7a3.3 3.3 0 0 0-5.7 3c-2.7-.1-5-1.4-6.6-3.3a3.3 3.3 0 0 0 1 4.4c-.5 0-1-.2-1.5-.4 0 1.6 1.1 3 2.7 3.3-.4.1-.8.2-1.2.1.3 1.3 1.6 2.3 3.1 2.3A6.6 6.6 0 0 1 4 17.7 9.3 9.3 0 0 0 9 19c5.6 0 8.7-4.7 8.7-8.7v-.4c.6-.4 1.1-.9 1.5-1.4Z"
            fill={c}
          />
        </svg>
      );
    case "instagram":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke={c}
            strokeWidth="1.5"
          />
          <circle cx="12" cy="12" r="3.5" stroke={c} strokeWidth="1.5" />
          <circle cx="17.5" cy="6.5" r="1.2" fill={c} />
        </svg>
      );
    case "linkedin":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3"
            stroke={c}
            strokeWidth="1.5"
          />
          <rect x="7" y="10" width="2.4" height="7" fill={c} />
          <circle cx="8.2" cy="7.5" r="1.2" fill={c} />
          <path
            d="M14 10c-1.6 0-2.6.9-2.6 2.7V17h2.4v-3.1c0-.9.5-1.5 1.3-1.5s1.3.6 1.3 1.5V17h2.4v-3.6C18.8 11 17.6 10 16 10Z"
            fill={c}
          />
        </svg>
      );
    default:
      return null;
  }
}
