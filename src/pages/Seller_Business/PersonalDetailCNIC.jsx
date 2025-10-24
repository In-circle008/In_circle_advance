// src/pages/PersonalDetailCNIC.jsx
import  { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../../styles/CreateAccount.module.css';

export default function PersonalDetailCNIC() {
  const navigate = useNavigate();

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
            <div className=" flex-1 flex flex-col  items-center px-5 py-4 sm:px-16 sm:py-0 bg-white max-h-[795px]" >
              <div className={`mb-[22px] w-full text-left d-flex`}>
                

                <button 
                  onClick={() => navigate('/identity-verification')} 
                  className="pb-2 focus:outline-none" 
                >
                  <img 
                    src="/arrow-back.svg" 
                    alt="Back to login" 
                    className="h-6 w-6" 
                    
                  />
                </button>
                <h1 className={styles.sa_heading_3} >Enter Your CNIC details</h1>


              </div>

                <div className="flex flex-col items-center w-full">
                  <div className="w-[445px]  max-w-[93%] mb-[20px]"> 
                    <label htmlFor="email" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                      Enter Full Name
                    </label>
                    <input
                    className={`w-full h-[44px] ${styles.sa_input1}`}
                      id="email"
                      style={{ height: '48px' }}
                      placeholder="Shahbaz Ali"
                    />
                  </div>
                
                  <div className="w-[445px]  max-w-[93%] mb-[20px]"> 
                    <label htmlFor="password" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                      Enter Card Number
                    </label>
                    <input
                      type="password"
                      className={`w-full h-[48px] ${styles.sa_input1}`}
                      id="password"
                      style={{ height: '48px' }}
                      placeholder="35202-1234567-8"
                
                    />
                  </div>
                </div>


                <div className="flex flex-col items-center">
                  <div className="relative w-[150px] h-[145.52px] border-[0.459px] border-dashed border-[#000] rounded-md flex items-center justify-center">
                    <span className="text-xl text-black flex items-center justify-center w-[17px] h-[18px] bg-[#DDE1E6]">
                      <span className="mt-[-5px]" > +</span> 
                    </span>
                  </div>
                    <p className="mt-1 mb-3 text-sm text-gray-600">CNIC Front</p>
                </div>

                <div className="flex flex-col items-center">
                  <div className="relative w-[150px] h-[145.52px] border-[0.459px] border-dashed border-[#000] rounded-md flex items-center justify-center">
                    <span className="text-xl text-black flex items-center justify-center w-[17px] h-[18px] bg-[#DDE1E6]">
                       <span className="mt-[-5px]" > +</span> 
                    </span>
                  </div>
                    <p className="mt-1 mb-3 text-sm text-gray-600">CNIC Back</p>
                </div>


              

                <div className="flex flex-row justify-center gap-3">
                  
                  <button
                    onClick={() => navigate('/personal-information')}
                    type="button"
                    className={` ${styles.profile_setup_btn2}`}
                  >
                    Confirm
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
