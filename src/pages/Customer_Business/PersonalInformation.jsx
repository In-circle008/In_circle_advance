// src/pages/PersonalInformation.jsx
import  { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../../styles/CreateAccount.module.css';

export default function PersonalInformation() {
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
              <div className={`mb-[28px] w-full text-left d-flex`}>
                

                <button 
                  onClick={() => navigate('/customer/identity-verification')} 
                  className="pb-2 focus:outline-none" 
                >
                  <img 
                    src="/arrow-back.svg" 
                    alt="Back to login" 
                    className="h-6 w-6" 
                    
                  />
                </button>
                <h1 className={`${styles.txt8} ${styles.txt11} ml-[15px]`}>Personal Details (1/2)</h1>


              </div>

                <div className="flex flex-col items-center w-full mb-2">
                  <div className="w-[520px]  max-w-[95%] mb-[25px]"> 
                    <label htmlFor="password" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                      Name
                    </label>
                    <input
                      type="text"
                      className={`w-full h-[44px] ${styles.sa_input1}`}
                      id="Name"
                      placeholder="Enter your name"
                
                    />
                  </div>
                  <div className="w-[520px]  max-w-[95%] mb-[25px]"> 
                    <label htmlFor="email" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                      Gender
                    </label>
                    <input
                    className={`w-full h-[44px] ${styles.sa_input1}`}
                      id="Gender"
                      type="text"
                      placeholder="Male/Female"
                    />
                  </div>
                
                  <div className="w-[520px]  max-w-[95%] mb-[25px]"> 
                    <label htmlFor="password" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                      Address
                    </label>
                    <input
                      type="text"
                      className={`w-full h-[44px] ${styles.sa_input1}`}
                      id="Address"
                      placeholder="E.g I1/2 Street 21"
                
                    />
                  </div>

                  <div className='d-flex justify-between'>
                    <div className="w-[260px]  max-w-[48%] mb-[25px]"> 
                      <label htmlFor="password" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                        Postal Code
                      </label>
                      <input
                        type="text"
                        className={`w-full h-[44px] ${styles.sa_input1}`}
                        id="Postal Code"
                        placeholder="47070"
                  
                      />
                    </div>
                    <div className="w-[260px]  max-w-[48%] mb-[25px]"> 
                      <label htmlFor="password" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                        City
                      </label>
                      <input
                        type="text"
                        className={`w-full h-[44px] ${styles.sa_input1}`}
                        id="city"
                        placeholder="E.g Islamabad"
                  
                      />
                    </div>
                  </div>

                  <div className="w-[520px]  max-w-[95%] mb-[25px]"> 
                    <label htmlFor="password" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                      Province
                    </label>
                    <input
                      type="text"
                      className={`w-full h-[44px] ${styles.sa_input1}`}
                      id="Province"
                      placeholder="E.g punjab"
                
                    />
                  </div>
                </div>


               


              

                <div className="flex flex-row justify-center gap-3">
                  
                  <button
                    onClick={() => navigate('/customer/personal-information2')}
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
