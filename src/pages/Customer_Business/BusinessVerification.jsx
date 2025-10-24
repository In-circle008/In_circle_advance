// src/pages/Customer_Business/BusinessVerification.jsx
import  { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../../styles/CreateAccount.module.css';

export default function BusinessVerification() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [activeItem, setActiveItem] = useState(null);
  const containerRef = useRef(null);
  const handleAction = (item) => {
  if (item.type === 'upload') {
    fileInputRef.current?.click(); // Trigger file input
  } else {
    navigate(item.path); // Navigate for other items
  }
};
  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setActiveItem(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleItem = (item) => {
    setActiveItem(activeItem === item ? null : item);
  };

  // Updated items array with action types
const items = [
  { 
    id: 1, 
    title: 'Business Information', 
    action: 'Complete the Form',
    path: '/customer/business-information',
    type: 'navigate' // Special type for upload
  },
  { 
    id: 2, 
    title: 'Business Verification', 
    action: 'Complete the Form',
    path: '/customer/business-verification-from',
    type: 'navigate'
  },
 
];



  useEffect(() => {
    document.body.style.overflow = 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);
  

  return (


    
    <div className="w-full min-h-screen bg-gray-100 flex justify-center items-start overflow-hidden ">
        
        <div  className="flex w-full min-h-screen bg-gray-100 max-w-[1200px]">
          <div className="w-[509px] h-full flex items-center bg-black sticky top-0 ">
            <img
              src="/login_image_left.JPEG"
              alt="Login Visual"
              className="max-h-full object-contain"
            />
          </div>

          <div className="flex-1 flex flex-col bg-white max-h-[797px] relative">  
  
            {/* Right Section - Form   */}

            
              {/* Hidden file input */}
              <input 
                type="file" 
                ref={fileInputRef}
                className="hidden"
                onChange={(e) => {
                  // Handle file upload logic here
                  console.log('Selected file:', e.target.files[0]);
                }}
              />

              


            <div className=" flex-1 flex flex-col  items-center px-5 py-4 sm:px-16 sm:py-0 bg-white max-h-[797px]" >
              <div className={`${styles['mb-84']} w-full text-left d-flex ml-2`}>
                

                <button 
                  onClick={() => navigate('/customer/profile-setup-main')} 
                  className="pb-2 focus:outline-none" 
                >
                  <img 
                    src="/arrow-back.svg" 
                    alt="Back to login" 
                    className="h-6 w-6" 
                  />
                </button>
                <h1 className={`${styles.txt8} ${styles.txt11} ml-5 pl-5`} >Business Verification</h1>
                
              </div>
                 {/* parent div */}
                <div className={`mt-[20px] w-[97%] max-w-[540px] mb-[170px]  flex flex-col justify-center items-center`}>
                  <div className='mb-[50px]' >
                    <p className={`${styles.profile_setup_h2} text-start font-[24px] `}>Following Information is needed from you</p>

                  </div>
                  
                  {/* this div should center horizontally */}
                  <div ref={containerRef} className={`pl-[40px] py-[22px] max-w-[490px] w-full ${styles.sa_div1}`}>
                    {items.map((item) => (
                      <div key={item.id} className="relative">
                        <div 
                          className="flex items-center mb-[34px] cursor-pointer" 
                          onClick={() => toggleItem(item.id)}
                        >
                          <div className="flex items-center justify-center w-6 h-6 rounded-[3.857px] bg-gray-300 border-none mr-5">
                            <span></span>
                          </div>
                          <p className={`${styles.profile_setup_h2} ${styles.profile_setup_txt1}`}>
                            {item.title}
                          </p>
                        </div>

                        {activeItem === item.id && (
                          <div className="relative ml-5">
                            {/* Sharp 90-degree perpendicular connector */}
                            <div className="absolute left-[24px] top-[-22px] h-[60px] w-[40px] overflow-hidden">
                              <svg width="100%" height="100%" viewBox="0 0 40 60" preserveAspectRatio="none">
                                <path 
                                  d="M3 0 V40 H40" 
                                  stroke="#9CA3AF" 
                                  strokeWidth="2" 
                                  strokeDasharray="3,3" 
                                  fill="none"
                                  strokeLinecap="round"
                                />
                              </svg>
                            </div>
                            
                            <div className="ml-[55px] mb-[34px] pl-4 mt-[-13px] bg-gray-100 rounded-md animate-fadeIn">
                              <button 
                                className={`${styles.sa_btn2}`}
                                onClick={() =>  handleAction(item) }
                              >
                                {item.action}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-row justify-center gap-3">
                  
                  <button
                    onClick={() => navigate('/customer/agreement-business-verification')}
                    type="button"
                    className={` ${styles.profile_setup_btn2}`}
                  >
                    Continue
                  </button>
                </div>
              <div className="mt-auto w-full"> {/* mt-auto does the magic */}
                <div className="flex justify-center gap-4 py-4">
                  <img
                    src="/Google_play_btn.svg"
                    alt="Google Play"
                    className="h-9"
                  />
                  <img
                    src="/App_store_btn.svg"
                    alt="App Store"
                    className="h-9"
                  />
                </div>
              </div>
            </div>
        </div>
        </div>
    </div>
  );
}
