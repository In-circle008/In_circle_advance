// src/pages/ReadyAuth.jsx
import  { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


import styles from '../../styles/CreateAccount.module.css';
export default function ReadyAuth() {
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

          {/* Right Section - Form   */}
          <div className=" flex-1 flex flex-col  items-center px-5 py-4 sm:px-16 sm:py-0 bg-white max-h-[797px]" >
            <div className={`${styles['mb-84']} w-full text-left d-flex`}>
              

              <button 
                onClick={() => navigate('/login')} 
                className="p-2 focus:outline-none" 
              >
                <img 
                  src="/arrow-back.svg" 
                  alt="Back to login" 
                  className="h-6 w-6" 
                  
                />
              </button>

            </div>

            <div className="w-full mb-5 text-center  mt-[90px]"> 
              
              <div className={`mb-3 flex justify-center items-center`}>
                <img src="/create-account-logo.svg" alt="Logo" className="logo_Create_account mr-2" />
                <h1 className={styles.logo_Create_account_txt} >In Circle</h1>
              </div>


              <p className={`${styles.sa_h1} ${styles.sa_h2} `}>
                Ready to Go!
              </p>
              <p 
                className={`${styles.sa_h3} ${styles.sa_h7} ${styles.sa_blur_txt2} w-[250px] mx-auto text-center`} 
              >
                Your account has been created successfully.
              </p>
            </div>
              
           

              <div className="flex flex-row justify-center gap-3">
                
                <button
                  onClick={() => navigate('/profile-setup')}
                  type="button"
                  className={` py-2 rounded-md transition ${styles.verify_btn_enabled} ${styles.verify_btn2}`}
                >
                  Back to Login
                </button>
              </div>
            

            <div className="flex justify-center w-full gap-4 mt-[250px]">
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
  );
}
