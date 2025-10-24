// src/pages/Login.jsx
import React, { useEffect } from 'react';
import styles from '../../styles/CreateAccount.module.css';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';


export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Here you would typically:
    // 1. Validate form data
    // 2. Submit to backend (you'll add this later)
    // 3. On success, navigate to OTP page
    
    // For now, just navigate to OTP page
    navigate('/otp-verification');
  };

  useEffect(() => {
    document.body.style.overflow = 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);
  
  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center items-start overflow-hidden ">
        
        {/* adjust as per your requirement {max-w-[1200px]}. this div should be in top and center when zoom out and screen is too big */}
        <div  className="flex w-full min-h-screen bg-gray-100 max-w-[1200px]">
          {/* Left Section - Image */}
          <div className="w-[509px] h-full flex items-center bg-black sticky top-0 ">
            <img
              src="/login_image_left.JPEG"
              alt="Login Visual"
              className="max-h-full object-contain"
            />
          </div>

          {/* Right Section - Form   */}
          <div className=" flex-1 flex flex-col  items-center px-5 py-4 sm:px-16 sm:py-0 bg-white max-h-[797px]" >
            <div className={`${styles['mb-45']} w-full text-left d-flex`}>
              <img src="/create-account-logo.svg" alt="Logo" className="logo_Create_account mr-2" />
              <h1 className={styles.logo_Create_account_txt} >In Circle</h1>
            </div>

              <div className="w-full mb-5">
                <p className={`flex justify-center ${styles.sa_h1} ${styles.sa_h2} ${styles.login_h1}`}>Login</p>
                <p className={`flex justify-center ${styles.sa_h3} ${styles.sa_blur_txt} `}>For business</p>

              </div>
            <form className="w-full max-w-50rem w-100 space-y-4" onSubmit={handleSubmit}  >
              
              <div className="flex flex-col items-center w-full">
              <div className="w-[358px]  max-w-full mb-3"> 
                <label htmlFor="email" className={`${styles.sa_h3} ${styles.sa_form_h1} ${styles.sa_blur_txt}`}>
                  Email or Phone Number
                </label>
                <input
                className={`w-full h-[48px] ${styles.customFormControl}`}
                  id="email"
                  style={{ height: '48px' }}
                />
              </div>

              <div className="w-[358px] max-w-full"> 
                <label htmlFor="password" className={`${styles.sa_h3} ${styles.sa_form_h1} ${styles.sa_blur_txt}`}>
                  Password
                </label>
                <input
                  type="password"
                  className={`w-full h-[48px] ${styles.customFormControl}`}
                  id="password"
                  style={{ height: '48px' }}

                />
              </div>
            </div>

              

              

              <div className="flex items-center justify-between mt-5">
                <label className={`${styles.sa_h3} ${styles.sa_h4} ${styles.sa_black_txt}`}>
                  <input 
                    type="checkbox" 
                    className={`${styles.customCheckbox}`} 
                  />
                  Remember me
                </label>

                <a href="#" className={`${styles.sa_h3} ${styles.sa_h4} ${styles.sa_link}`}>
                  Forgot password?
                </a>
              </div>

              <label className={`${styles.sa_h3} ${styles.sa_h4} ${styles.sa_black_txt}`}>
                <input type="checkbox" className={`${styles.customCheckbox}`} />
                <span>
                  I agree to all the <a href="#" className={`${styles.sa_link}`}>Terms</a> and <a href="#" className={`${styles.sa_link}`}>Privacy Policy</a>.
                </span>
              </label>

              <div className="flex flex-row gap-3 mt-4">
                <button
                  type="submit"
                  className={`flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition ${styles.verify_btn}`}
                >
                  Login
                </button>

                <button
                  type="button"
                  className={`flex-1 border border-gray-300 py-2 text-white transition flex items-center justify-center gap-2 ${styles.login_goolge_btn} `}
                >
                  <img src="/google-icon.svg" alt="Google" className="w-5 h-5" />
                  Sign in with Google
                </button>
              </div>
            </form>

            <p className={`${styles.sa_h3} ${styles.sa_h5}`}>
              Don't have an account?{' '}
              <Link to="/create-account" className={`${styles.sa_link}`}>
                Sign up
              </Link>
            </p>


            

            <div className="flex justify-center w-full gap-4 mt-[135px]">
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
