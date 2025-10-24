
// src/pages/Customer_Business/Agreement.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../../styles/CreateAccount.module.css';
import agreementImg from '/agreement.jpg'; // From public folder

export default function Agreement() {
  const navigate = useNavigate();
  const [activeSections, setActiveSections] = useState([false, false, false]);

  useEffect(() => {
    document.body.style.overflow = 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const toggleSection = (index) => {
    const newActiveSections = [...activeSections];
    newActiveSections[index] = !newActiveSections[index];
    setActiveSections(newActiveSections);
  };

  const allAccepted = activeSections.every(section => section);

  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center items-start overflow-hidden">
      <div className="flex w-full min-h-screen bg-gray-100 max-w-[1200px]">
        {/* Left Image Section */}
        <div className="w-[509px] h-full flex items-center bg-black sticky top-0">
          <img
            src="/login_image_left.JPEG"
            alt="Login Visual"
            className="max-h-full object-contain"
          />
        </div>

        {/* Right Content Section */}
        <div className="flex-1 flex flex-col bg-white max-h-[797px] relative">
          <div className="flex-1 flex flex-col items-center px-5 py-4 sm:px-16 sm:py-0 bg-white max-h-[795px]">
            {/* Header */}
            <div className="mb-auto w-full text-left d-flex">
              <button 
                onClick={() => navigate('/customer/identity-verification')} 
                className="pb-2 focus:outline-none"
              >
                <img 
                  src="/arrow-back.svg" 
                  alt="Back" 
                  className="h-6 w-6" 
                />
              </button>
              <h1 className={styles.sa_heading_3}>Incircle Provider Agreement</h1>
            </div>

            {/* Agreement Image */}
            <div className="w-full flex justify-center pt-[30px]">
              <img
                src={agreementImg}
                alt="Agreement"
                className={styles.sa_agreement_img}
              />
            </div>

            {/* Agreement Sections */}
            <div className="w-full flex flex-col pl-[50px] py-6">
              <p className={`${styles.txt5} mb-[25px] max-w-[470px]`}>
                Legal Documents Related to incircle provider Mobile Apps For Provider
              </p>

              {/* Privacy Policy */}
              <div 
                className={`flex mb-[20px] flex-col justify-start rounded-[9px] max-w-[470px] cursor-pointer ${
                  activeSections[0] ? 'bg-[#003C4E]' : 'bg-[#F2F4F8]'
                }`}
                onClick={() => toggleSection(0)}
              >
                <div className="w-4/5 p-[10px]">
                  <p className={` ${ activeSections[0] ?  `${styles.txt4_active}` : `${styles.txt4}` } `}>
                    Privacy Policy
                  </p>
                  <p className={`${ activeSections[0] ?  `${styles.txt3_active}` : `${styles.txt3}` }`}>
                    12-Dec-2024
                  </p>
                </div>
              </div>

              {/* End User License Agreement */}
              <div 
                className={`flex mb-[20px] flex-col justify-start rounded-[9px] max-w-[470px] cursor-pointer ${
                  activeSections[1] ? 'bg-[#003C4E]' : 'bg-[#F2F4F8]'
                }`}
                onClick={() => toggleSection(1)}
              >
                <div className="w-4/5 p-[10px]">
                  <p className={`${ activeSections[1] ?  `${styles.txt4_active}` : `${styles.txt4}` }`}>
                    End User License Agreement
                  </p>
                  <p className={`${ activeSections[1] ?  `${styles.txt3_active}` : `${styles.txt3}` }`}>
                    12-Dec-2024
                  </p>
                </div>
              </div>

              {/* Terms of Use */}
              <div 
                className={`mb-[20px] flex flex-col justify-start rounded-[9px] max-w-[470px] cursor-pointer ${
                  activeSections[2] ? 'bg-[#003C4E]' : 'bg-[#F2F4F8]'
                }`}
                onClick={() => toggleSection(2)}
              >
                <div className="w-4/5 p-[10px]">
                  <p className={`${ activeSections[2] ?  `${styles.txt4_active}` : `${styles.txt4}` }`}>
                    Term Of Use
                  </p>
                  <p className={`${ activeSections[2] ?  `${styles.txt3_active}` : `${styles.txt3}` }`}>
                    12-Dec-2024
                  </p>
                </div>
              </div>
            </div>

            {/* Accept All Button */}
            <div className="flex flex-row justify-center gap-3 mt-auto">
              <button
                onClick={() => navigate('/customer/profile-setup-main')}
                type="button"
                className={`${styles.profile_setup_btn2} ${styles.Accept_btn_dis} ${
                  allAccepted ? styles.Accept_btn_enabled  : 'opacity-50 cursor-not-allowed'
                }`}
                disabled={!allAccepted}
              >
                Accept All
              </button>
            </div>

            {/* App Store Buttons */}
            <div className="mt-auto w-full">
              <div className="flex justify-center gap-4 pt-4">
                <img src="/Google_play_btn.svg" alt="Google Play" className="h-9" />
                <img src="/App_store_btn.svg" alt="App Store" className="h-9" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}