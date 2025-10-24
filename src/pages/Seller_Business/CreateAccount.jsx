// src/pages/CreateAccount.jsx
import React, { useEffect } from 'react';
import styles from '../../styles/CreateAccount.module.css';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';



export default function CreateAccount() {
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
      document.body.style.overflow = 'auto'; // reset on unmount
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
            <div className={`${styles['mb-84']} w-full text-left d-flex`}>
              <img src="/create-account-logo.svg" alt="Logo" className="logo_Create_account mr-2" />
              <h1 className={styles.logo_Create_account_txt} >In Circle</h1>
            </div>

              <div className="w-full mb-5">
                <p className={styles.sa_h2}>Create account</p>
                <p className={styles.sa_h3}>For business</p>

              </div>
            <form className="w-full max-w-50rem w-100 space-y-4" onSubmit={handleSubmit} >
              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="firstName" className={`${styles.sa_h3} ${styles.sa_form_h1}`}>First Name</label>
                  <input 
                    type="text" 
                    className={`form-control ${styles.customFormControl}`} 
                    id="firstName" 
                    placeholder="John" 
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="lastName" className={`${styles.sa_h3} ${styles.sa_form_h1}`}>Last Name</label>
                  <input 
                    type="text" 
                    className={`form-control ${styles.customFormControl}`} 
                    id="lastName" 
                    placeholder="Doe" 
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="email" className={`${styles.sa_h3} ${styles.sa_form_h1}`}>Email</label>
                  <input 
                    type="email" 
                    className={`form-control ${styles.customFormControl}`} 
                    id="email" 
                    placeholder="john@example.com" 
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="dob" className={`${styles.sa_h3} ${styles.sa_form_h1}`}>Date of Birth (DD/MM/YYYY)</label>
                  <input 
                    type="text" 
                    className={`form-control ${styles.customFormControl}`} 
                    id="dob" 
                    placeholder="31/12/1990" 
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label htmlFor="password" className={`${styles.sa_h3} ${styles.sa_form_h1}`}>Password</label>
                  <input 
                    type="password" 
                    className={`form-control ${styles.customFormControl}`} 
                    id="password" 
                    placeholder="••••••••" 
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="confirmPassword" className={`${styles.sa_h3} ${styles.sa_form_h1}`}>Confirm Password</label>
                  <input 
                    type="password" 
                    className={`form-control ${styles.customFormControl}`} 
                    id="confirmPassword" 
                    placeholder="••••••••" 
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <label className={`${styles.sa_h3} ${styles.sa_h4}`}>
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

              <label className={`${styles.sa_h3} ${styles.sa_h4}`}>
                <input type="checkbox" className={`${styles.customCheckbox}`} />
                <span>
                  I agree to all the <a href="#" className={`${styles.sa_link}`}>Terms</a> and <a href="#" className={`${styles.sa_link}`}>Privacy Policy</a>.
                </span>
              </label>

              <div className="flex flex-row gap-3">
                <button
                  type="submit"
                  className={`flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition ${styles.verify_btn}`}
                >
                  Verify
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
              Already have an account?{' '}
              <Link to="/login" className={`${styles.sa_link}`}>
                Login
              </Link>
            </p>
            <p className={`${styles.sa_h3} ${styles.sa_h6}`}>
              Ues as a Guest
            </p>

            <div className="flex justify-center w-full gap-4 mt-[60px]">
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
