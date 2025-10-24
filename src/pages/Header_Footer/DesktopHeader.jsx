import { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./header.module.css";

const DesktopHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Row - Location Button */}
       

        {/* Main Navigation Bar */}
        <div className={`${styles.navbar} px-2 flex items-center justify-between w-full relative`}>
        
        {/* Section 1 - Left Side (30% width) */}
        <div className="flex-1 max-w-[30%] flex justify-start">
            <button className="flex items-center justify-center bg-[#FFF] rounded-md px-4 py-2  h-[39px] text-[rgba(0, 60, 78, 0.72)] whitespace-nowrap"> 
                <svg 
                className="w-5 h-5 mr-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                >
                    <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" 
                    />
                    <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" 
                    />
                </svg>
                <span className="text-center">Location</span>
                <svg 
                className="w-5 h-5 ml-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
            >
                <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M19 9l-7 7-7-7" 
                />
            </svg>
            </button>
        </div>

        {/* Section 2 - Middle (35% width) */}
        <div className="flex-1 max-w-[35%] flex justify-center">
            <nav className="hidden md:flex space-x-8">
            <NavLink 
                to="/feeds" 
                className={({ isActive }) => 
                `   text-sm font-medium ${
                    isActive ? 'text-blue-200' : 'text-white hover:text-blue-500'
                }`
                }
            >
                My Feeds
            </NavLink>
            <NavLink 
                to="/bookings" 
                className={({ isActive }) => 
                `   text-sm font-medium ${
                    isActive ? 'text-blue-600' : 'text-white hover:text-blue-500'
                }`
                }
            >
                My Bookings
            </NavLink>
            <NavLink 
                to="/favorites" 
                className={({ isActive }) => 
                `   text-sm font-medium ${
                    isActive ? 'text-blue-600' : 'text-white hover:text-blue-500'
                }`
                }
            >
                My Favourite
            </NavLink>
            </nav>
        </div>

        {/* Section 3 - Right Side (35% width) */}
        <div className="flex-1 max-w-[35%] flex justify-end">
            <div className="hidden md:flex items-center space-x-6">
            <button className="text-white hover:text-blue-500">
                    <svg 
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    >
                    <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
                    />
                    </svg>
                </button>
                <button className="text-white hover:text-blue-500">
                    <svg 
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    >
                    <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" 
                    />
                    </svg>
                </button>
                <button className="text-white hover:text-blue-500">
                    <svg 
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    >
                    <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                    />
                    </svg>
                </button>
                <NavLink 
                    to="/account" 
                    className="  text-sm font-medium text-white hover:text-blue-500"
                >
                    My Account
                </NavLink>
                <NavLink  to="/register" className={`${styles.btn1} flex items-center justify-center h-[40px]  ml-[10px] mr-[40px]`} >
                    Register
                </NavLink>

                </div>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-500 hover:text-gray-900"
        >
          {mobileMenuOpen ? (
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M6 18L18 6M6 6l12 12" 
              />
            </svg>
          ) : (
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M4 6h16M4 12h16M4 18h16" 
              />
            </svg>
          )}
        </button>
        </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 pb-3 space-y-1">
          <NavLink
            to="/feeds"
            className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
            onClick={() => setMobileMenuOpen(false)}
          >
            My Feeds
          </NavLink>
          <NavLink
            to="/bookings"
            className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
            onClick={() => setMobileMenuOpen(false)}
          >
            My Bookings
          </NavLink>
          <NavLink
            to="/favorites"
            className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
            onClick={() => setMobileMenuOpen(false)}
          >
            My Favourite
          </NavLink>
        </div>
      )}










      <div className ={`${styles.navbar} flex items-center w-full py-3 bg-[#2A2A2A]`}  >
        <div className="w-[20%] flex justify-start  items-center ">
            <button className="bg-transparent border-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M0 0V24H24V0H0ZM3.41421 2L12 10.5858L20.5858 2H3.41421ZM22 3.41421L13.4142 12L22 20.5858V3.41421ZM20.5858 22L12 13.4142L3.41421 22H20.5858ZM2 20.5858L10.5858 12L2 3.41421V20.5858Z" fill="white"/>
            </svg>

            </button>
            <span className={`${styles.logo_txt}`} >In Circle</span>
        </div>

        <div className="w-[70%] px-4">
            <div className="relative flex items-center border border-[#C1C7CD] overflow-hidden"
    style={{ border: '1px solid var(--CoolGray-30, #9b9fa2ff) !important' }} >

                {/* Search icon (showing at top left, should show in middle vertically with some padding at left side) */}
            <div className=" pl-3 flex items-center">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
            </div>

            <span className="pl-4 pr-2 text-gray-500 whitespace-nowrap">Search for</span>
            
            <input
                type="text"
                placeholder=" "
                className="flex-grow outline-none bg-transparent"
            />
            
            {/* here a place holder 'Search category' should shown */}
            <div className="w-[25%]  py-2  border-l border-gray-300 bg-white">
                <select  aria-label="Search categories" className="w-full h-full pl-2 pr-8 bg-transparent appearance-none outline-none">
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Fashion</option>
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                </svg>
                </div>
            </div>
            
            
            </div>
        </div>

 
 
 
         <div className="w-[10%]  flex justify-end">
            <button className="max-w-[80%] min-w-[100px] bg-white text-black py-2 px-4   hover:bg-blue-700 transition-colors">
            Search
            </button>
        </div>
        </div>









    </header>
  );
};

export default DesktopHeader;