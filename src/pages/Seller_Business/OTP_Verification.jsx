// src/pages/OTP_Verification.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


import styles from '../../styles/CreateAccount.module.css';
export default function OTP_Verification() {
    const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);
  



  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) { // Only allow numbers
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      
      // Auto-focus next input
      if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`).focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const allFieldsFilled = otp.every(digit => digit !== '');
  const handleSubmit = (e) => {
      e.preventDefault();
      console.log('OTP Submitted:', otp.join(''));
      navigate('/ready-auth'); // Navigate to ReadyAuth page
    };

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
              {/* <img src="/create-account-logo.svg" alt="Logo" className="logo_Create_account mr-2" />
              <h1 className={styles.logo_Create_account_txt} >In Circle</h1> */}

              <button 
                onClick={() => navigate('/login')} // Navigates to login page
                className="p-2 focus:outline-none" // Removes default button styles
              >
                <img 
                  src="/arrow-back.svg" 
                  alt="Back to login" 
                  className="h-6 w-6" // Adjust size as needed
                />
              </button>

            </div>

            <div className="w-full mb-5 text-center"> 
              <p className={`${styles.sa_h1} ${styles.sa_h2} ${styles.login_h1}`}>
                OTP Verification
              </p>
              <p 
                className={`${styles.sa_h3} ${styles.sa_h7} mx-auto`} 
              >
                Enter the verification code we just sent to your number +233 *******53.
              </p>
            </div>
              
            <form className="w-full max-w-50rem w-100 space-y-4" onSubmit={handleSubmit}>
              <div className="d-flex flex-column align-items-center mb-[5rem]"> {/* Changed to column layout */}
                
                <div className="flex justify-center gap-3 mb-6">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(e, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className={`w-12 h-12 text-center text-2xl border-2 rounded-md 
                        ${digit ? 'border-blue-500' : 'border-gray-300'} 
                        focus:outline-none focus:border-blue-500 transition-colors`}
                    />
                  ))}
                </div>

                
                <p className={`${styles.sa_h3} ${styles.sa_h5}`}>
                  Didn’t receive code?{' '}
                  <a href="#" className={`${styles.sa_link}`}>
                    Resend
                  </a>
                </p>
              </div>

              <div className="flex flex-row justify-center gap-3">
                
                <button
                  type="submit"
                  disabled={!allFieldsFilled}
                  className={` py-2 rounded-md transition ${
                    allFieldsFilled 
                      ? styles.verify_btn_enabled 
                      : styles.verify_btn_disabled
                  } ${styles.verify_btn2}`}
                >
                  Verify
                </button>
              </div>
            </form>

            

            <div className="flex justify-center w-full gap-4 mt-[209px]">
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
