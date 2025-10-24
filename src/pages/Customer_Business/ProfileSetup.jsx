// src/pages/Customer_Business/ProfileSetup.jsx
import  { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../../styles/CreateAccount.module.css';

export default function ProfileSetup() {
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
            <div className=" flex-1 flex flex-col  items-center px-5 py-4 sm:px-16 sm:py-0 bg-white max-h-[797px]" >
              <div className={`${styles['mb-84']} w-full text-left d-flex`}>
                

                <button 
                  onClick={() => navigate('/ready-auth')} 
                  className="pb-2 focus:outline-none" 
                >
                  <img 
                    src="/arrow-back.svg" 
                    alt="Back to login" 
                    className="h-6 w-6" 
                    
                  />
                </button>
                <h1 className={styles.sa_heading_3} >Complete Your Profile</h1>


              </div>

                
                <div className={`mt-[30px] w-[80%] max-w-[475px]  mb-3 flex justify-start items-center`}>
                  
                  <img src="/face2.jpg" alt="Logo" className={`${styles.profile_setup_img}` }  />
                  
                  <div className='ml-4' >
                    <p className={`${styles.txt8} text-start`}>Hello</p>
                    <p className={`${styles.profile_setup_h2} text-start `}>Shahbaz Ali</p>
                  </div>
                
                </div>

                <div className={`flex mb-3 w-[85%] max-w-[455px] ${styles.txt9} `}>
                  <p>
                    Just few steps away from connecting with customers
                  </p>
                </div>
                <div className={`flex justify-center p-4 mb-[70px] w-[80%] max-w-[475px] ${styles.sa_div1}`}>
                  <div className=" max-w-md w-full"> 
                    <div className="flex items-center mb-4" onClick={() => navigate('/identity-verification')} > 
                      <div className="flex items-center justify-center w-7 h-8 rounded-full border-1 border-black bg-transparent mr-5">
                        <span className="text-black ">1</span>
                      </div>
                      <p className={`${styles.profile_setup_h2} ${styles.profile_setup_txt1} hover:cursor-pointer`}>Identify Verification</p>
                    </div>
                    <div className="flex items-center mb-4" onClick={() => navigate('/identity-verification')} > 
                      <div className="flex items-center justify-center w-7 h-8 rounded-full border-1 border-black bg-transparent mr-5">
                        <span className="text-black ">2</span>
                      </div>
                      <p className={`${styles.profile_setup_h2} ${styles.profile_setup_txt1} hover:cursor-pointer`}>Personal Details</p>
                    </div>
                    <div className="flex items-center mb-4" onClick={() => navigate('/identity-verification')} > 
                      <div className="flex items-center justify-center w-7 h-8 rounded-full border-1 border-black bg-transparent mr-5">
                        <span className="text-black ">3</span>
                      </div>
                      <p className={`${styles.profile_setup_h2} ${styles.profile_setup_txt1} hover:cursor-pointer`}>Proof of Business Ownership</p>
                    </div>
                    
                    <div className="flex items-center"  onClick={() => navigate('/proof-of-work')}> 
                      <div className="flex items-center justify-center w-7 h-8 rounded-full border-1 border-black bg-transparent mr-5">
                        <span className="text-black ">4</span>
                      </div>
                      <p className={`${styles.profile_setup_h2} ${styles.profile_setup_txt1} hover:cursor-pointer`}>Declaration</p>
                    </div>
                  </div>
                </div>
            

                <div className="flex flex-row justify-center gap-3">
                  
                  <button
                    onClick={() => navigate('/customer/identity-verification')}
                    type="button"
                    className={` ${styles.profile_setup_btn2}`}
                  >
                    Skip for now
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
