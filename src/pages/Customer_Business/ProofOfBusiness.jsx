// src/pages/Customer_Business/ProofOfBusiness.jsx
import { useNavigate } from 'react-router-dom';
import styles from '../../styles/CreateAccount.module.css';
import { useState, useEffect } from 'react';

export default function ProofOfBusiness() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);
  
const [uploadedFileName, setUploadedFileName] = useState('');

const handleFileUpload = (e) => {
  const file = e.target.files[0];
  if (file) {
    setUploadedFileName(file.name);
  }
};

const handleDelete = () => {
  setUploadedFileName('');
};



  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center items-start overflow-hidden ">
        
        <div  className="flex w-full min-h-[1100px] bg-gray-100 max-w-[1240px]">
          <div className="w-[568px] h-[900px] flex items-center bg-black sticky top-0 ">
            <img
              src="/login_image_left.JPEG"
              alt="Login Visual"
              className="max-h-full object-contain h-[897px] "
            />
          </div>

          <div className="flex-1 flex flex-col bg-white max-h-[897px] relative"> 
            {/* Right Section - Form   */}
            <div className=" flex-1 flex flex-col  items-center px-5 py-4 sm:px-16 sm:py-0 bg-white max-h-[795px]" >
              <div className={`mb-[22px] w-full text-left d-flex`}>
                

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
                <h1 className={`${styles.txt8} ${styles.txt11} ml-[40px]`} >Proof of Business</h1>


              </div>

              <div className="flex flex-col items-center w-full">
                  <div className="w-[445px]  max-w-[93%] mb-[30px]"> 
                    <label htmlFor="email" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                      Business Type *
                    </label>
                    <input
                    className={`w-full h-[44px] ${styles.sa_input1}`}
                      id="email"
                      placeholder="E.g: Individual Associate"
                    />
                  </div>
                
                  <div className="w-[445px]  max-w-[93%] mb-[30px]"> 
                    <label htmlFor="password" className={` mb-[10px] ${styles.profile_setup_h3} ${styles.color_ooo}`}>
                      National Tax Number (NTN)
                    </label>
                    <input
                      type="password"
                      className={`w-full h-[44px] ${styles.sa_input1}`}
                      id="password"
                      placeholder="E.g: 1234567890"
                
                    />
                  </div>
              </div>
              <div className="flex flex-col items-center w-full mb-[45px] ">
                  <div className="w-[445px]  max-w-[93%] mb-[20px]"> 
                    <p className={` mb-[10px] ${styles.txt5}  `}>
                      Upload photo that can help Admin assure of the services you provide, 
                      it can also be a Registration Certificate, Rental/Ownership documents 
                      or any Utility bill
                    </p>
                  </div>
                
                  <div className="w-[445px]  max-w-[93%] mb-[20px]"> 
                    <div className="w-full space-y-3">
                      {/* Heading */}
                      <h3 className="text-lg font-medium text-gray-900">Attachment</h3>

                      {/* Attachment Preview Row */}
                      <div className="w-full flex items-center max-h-[47px] justify-between p-3 rounded-lg border border-blue-400 bg-blue-50">
                        <div className="flex items-center gap-2">
                          {/* Attachment icon at 45deg angle */}
                           
                          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M16.0807 8.28671L9.18821 15.1792C8.34382 16.0236 7.19859 16.498 6.00446 16.498C4.81032 16.498 3.66509 16.0236 2.82071 15.1792C1.97632 14.3348 1.50195 13.1896 1.50195 11.9955C1.50195 10.8013 1.97632 9.65609 2.82071 8.81171L9.71321 1.91921C10.2761 1.35629 11.0396 1.04004 11.8357 1.04004C12.6318 1.04004 13.3953 1.35629 13.9582 1.91921C14.5211 2.48213 14.8374 3.24561 14.8374 4.04171C14.8374 4.8378 14.5211 5.60129 13.9582 6.16421L7.05821 13.0567C6.77674 13.3382 6.395 13.4963 5.99696 13.4963C5.59891 13.4963 5.21717 13.3382 4.93571 13.0567C4.65424 12.7752 4.49612 12.3935 4.49612 11.9955C4.49612 11.5974 4.65424 11.2157 4.93571 10.9342L11.3032 4.57421" stroke="#6D7280" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                          </svg>

                          {/* File name when uploaded */}
                          {uploadedFileName ? (
                            <span className="text-sm text-gray-700">{uploadedFileName}</span>
                          ) : null}
                        </div>
                        {/* Delete icon (only shown when file is uploaded) */}
                        {uploadedFileName && (
                          <button 
                            onClick={handleDelete}
                            className="text-red-500 hover:text-red-700"
                          >
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M2.25 4.5H3.75H15.75" stroke="#111827" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                              <path d="M14.25 4.5V15C14.25 15.3978 14.092 15.7794 13.8107 16.0607C13.5294 16.342 13.1478 16.5 12.75 16.5H5.25C4.85218 16.5 4.47064 16.342 4.18934 16.0607C3.90804 15.7794 3.75 15.3978 3.75 15V4.5M6 4.5V3C6 2.60218 6.15804 2.22064 6.43934 1.93934C6.72064 1.65804 7.10218 1.5 7.5 1.5H10.5C10.8978 1.5 11.2794 1.65804 11.5607 1.93934C11.842 2.22064 12 2.60218 12 3V4.5" stroke="#111827" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                              <path d="M7.5 8.25V12.75" stroke="#111827" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                              <path d="M10.5 8.25V12.75" stroke="#111827" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>

                          </button>
                        )}
                      </div>

                      {/* Upload Box */}
                      <div 
                        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center space-y-2"
                        style={{ minHeight: '120px' }}
                      >
                        <input 
                          type="file" 
                          onChange={handleFileUpload}
                          className="hidden" 
                          id="file-upload"
                        />

                        {/* Upload icon */}
                         
                        <svg 
                          onClick={() => document.getElementById('file-upload').click()}
                          className=" cursor-pointer" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="#6D7280" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                          <path d="M17 8L12 3L7 8" stroke="#6D7280" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                          <path d="M12 3V15" stroke="#6D7280" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>

                        {/* Text lines */}
                        <p className={`${styles.txt14}`}>
                          Drop here to attach or <span onClick={() => document.getElementById('file-upload').click()} className={`${styles.sa_link}`}>upload</span>
                        </p>
                        <p className="text-xs text-gray-500">
                          Max size: 5MB
                        </p>
                      </div>
                    </div>
                    
                  </div>
              </div>



              

                <div className="flex flex-row justify-center gap-3">
                  
                  <button
                    onClick={() => navigate('/customer/personal-information')}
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
