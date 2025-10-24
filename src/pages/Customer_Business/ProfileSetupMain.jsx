// src/pages/Seller_Business/ProfileSetup.jsx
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
            <div className=" flex-1 flex flex-col  items-center px-5 py-4 pt-5 sm:px-16 sm:py-0 bg-white max-h-[797px]" >
              <div className={`${styles['mb-84']} w-full text-left d-flex`}>
                

                <button 
                  onClick={() => navigate('/customer/profile-setup')} 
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

                
                <div className={`mt-[30px] w-[80%] max-w-[475px] mb-5 flex justify-start items-center`}>
                  
                  <img src="/face1.jpg" alt="Logo" className={`${styles.profile_setup_img}` } />
                  
                  <div className='ml-4' >
                    <p className={`${styles.profile_setup_h2} text-start `}>Emily</p>
                    <p className={`${styles.profile_setup_h3} text-start`}>Complete your profile</p>
                  </div>
                
                </div>
 
                <div className={`flex justify-center p-4 mb-[180px] w-[95%] max-w-[500px] ${styles.sa_div1}`}>
                  <div className=" px-6 max-w-md w-full"> 
                    <div className="flex items-center mb-4" onClick={() => navigate('/customer/identity-verification')} > 
                      <div className="flex items-center justify-center w-7 h-8 rounded-full border-1 border-black bg-black mr-5">
                        <span className="text-white ">1</span>
                      </div>
                      <p className={`${styles.profile_setup_h2} ${styles.profile_setup_txt1} hover:cursor-pointer leading-normal md:leading-relaxed`}>Identify Verification</p>
                    </div>
                    
                    <div className="flex items-center"  onClick={() => navigate('/customer/business-verification')}> 
                      <div className="flex items-center justify-center w-7 h-8 rounded-full border-1 border-black bg-transparent mr-5">
                        <span className="text-black ">2</span>
                      </div>
                      <p className={`${styles.profile_setup_h2} ${styles.profile_setup_txt1} hover:cursor-pointer leading-normal md:leading-relaxed`}>Proof of Business Ownership</p>
                    </div>
                  </div>
                </div>
            

                <div className="flex flex-row justify-center gap-3">
                  
                  <button
                    onClick={() => navigate('/login')}
                    type="button"
                    className={` ${styles.profile_setup_btn2}`}
                  >
                    Logout
                  </button>
                </div>
              <div className="mt-auto w-full"> {/* mt-auto does the magic */}
                <div className="flex justify-center gap-4 py-4  pt-5 ">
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
