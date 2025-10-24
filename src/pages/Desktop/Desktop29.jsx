import styles from "./Desktop1.module.css";

export default function Desktop29 () {

  return (
    <div className="  mx-[40px]   py-8">
      <div className={`  d-flex `}>
        <button 
          onClick={() => navigate('/profile-setup')} 
          className=" " >
          <img 
            src="/arrow-back.svg" 
            alt="Back to login" 
            className="h-6 w-6" 
          />
        </button>
        <h1 className={`${styles.txt1} ml-2`} >Back</h1>
                  
      </div>  
      <div className="flex justify-center ">
        <h1 className={`${styles.txt2} `} >Register Your Business</h1>
      
      </div>  


      <div className="flex w-full">
        {/* Left Column (60%) - Input Fields */}
        <div className="w-[60%] pr-[70px] mt-[65px]">
          {/* Input Field 1 */}
          <div className="mb-4 relativen">
            <div className={`${styles.input1} flex items-center`}>
              {/* Pencil Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.23047 21H20.7696" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7.12891 17V13L16.8728 3L20.7704 7L11.0265 17H7.12891Z" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M13.9492 6L17.8468 10" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              
              {/* Input with placeholder */}
              <input
                type="text"
                placeholder="Business Name"
                className={` ml-3 flex-grow outline-none`}
              />
              
              {/* Dropdown Icon */}
            {/* <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 7.5L9.37484 16.8748L18.7497 7.5H0Z" fill="#003C4E"/>
            </svg> */}

            </div>
          </div>
          {/* Input Field 2 */}
          <div className="mb-4 relativen">
            <div className={`${styles.input1} flex items-center`}>
              {/* Pencil Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.23047 21H20.7696" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7.12891 17V13L16.8728 3L20.7704 7L11.0265 17H7.12891Z" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M13.9492 6L17.8468 10" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              
              {/* Input with placeholder */}
              <input
                type="text"
                placeholder="Seller Type"
                className={` ml-3 flex-grow outline-none`}
              />
              
              {/* Dropdown Icon */}
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 7.5L9.37484 16.8748L18.7497 7.5H0Z" fill="#003C4E"/>
              </svg>

            </div>
          </div>
          {/* Input Field 3 */}
          <div className="mb-4 relativen">
            <div className={`${styles.input1} flex items-center`}>
              {/* Pencil Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.23047 21H20.7696" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7.12891 17V13L16.8728 3L20.7704 7L11.0265 17H7.12891Z" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M13.9492 6L17.8468 10" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              
              {/* Input with placeholder */}
              <input
                type="text"
                placeholder="Business Category"
                className={` ml-3 flex-grow outline-none`}
              />
              
              {/* Dropdown Icon */}
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 7.5L9.37484 16.8748L18.7497 7.5H0Z" fill="#003C4E"/>
              </svg>

            </div>
          </div>
          {/* Input Field 4 */}
          <div className="mb-4 relativen">
            <div className={`${styles.input1} flex items-center`}>
              {/* Pencil Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3.23047 21H20.7696" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7.12891 17V13L16.8728 3L20.7704 7L11.0265 17H7.12891Z" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M13.9492 6L17.8468 10" stroke="#003C4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              
              {/* Input with placeholder */}
              <input
                type="text"
                placeholder="Business Subcategory"
                className={` ml-3 flex-grow outline-none`}
              />
              
              {/* Dropdown Icon */}
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 7.5L9.37484 16.8748L18.7497 7.5H0Z" fill="#003C4E"/>
              </svg>

            </div>
          </div>

          {/* Input Field 5 */}
          <div className="mb-4 relativen">
            <div className={`${styles.input1} flex items-center`}>
              {/* Pencil Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 21C4.45 21 3.97933 20.8043 3.588 20.413C3.19667 20.0217 3.00067 19.5507 3 19V5C3 4.45 3.196 3.97933 3.588 3.588C3.98 3.19667 4.45067 3.00067 5 3H19C19.55 3 20.021 3.196 20.413 3.588C20.805 3.98 21.0007 4.45067 21 5V19C21 19.55 20.8043 20.021 20.413 20.413C20.0217 20.805 19.5507 21.0007 19 21H5ZM5 19H19V5H5V19ZM6 17H18L14.25 12L11.25 16L9 13L6 17Z" fill="#003C4E"/>
              </svg>


              
              {/* Input with placeholder */}
              <input
                type="text"
                placeholder="Upload Image"
                className={` ml-3 flex-grow outline-none`}
              />
              
              {/* Dropdown Icon */}
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 16V7.85L8.4 10.45L7 9L12 4L17 9L15.6 10.45L13 7.85V16H11ZM6 20C5.45 20 4.97933 19.8043 4.588 19.413C4.19667 19.0217 4.00067 18.5507 4 18V15H6V18H18V15H20V18C20 18.55 19.8043 19.021 19.413 19.413C19.0217 19.805 18.5507 20.0007 18 20H6Z" fill="#003C4E"/>
            </svg>


            </div>
          </div>
          {/* Input Field 4 */}
          <div className="mb-4 relativen">
            <div className={`${styles.input1} flex items-center`}>
              {/* Pencil Icon */}
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2ZM12 4C9.87827 4 7.84344 4.84285 6.34315 6.34315C4.84285 7.84344 4 9.87827 4 12C4 14.1217 4.84285 16.1566 6.34315 17.6569C7.84344 19.1571 9.87827 20 12 20C14.1217 20 16.1566 19.1571 17.6569 17.6569C19.1571 16.1566 20 14.1217 20 12C20 9.87827 19.1571 7.84344 17.6569 6.34315C16.1566 4.84285 14.1217 4 12 4ZM12 6C12.2449 6.00003 12.4813 6.08996 12.6644 6.25272C12.8474 6.41547 12.9643 6.63975 12.993 6.883L13 7V11.586L15.707 14.293C15.8863 14.473 15.9905 14.7144 15.9982 14.9684C16.006 15.2223 15.9168 15.4697 15.7488 15.6603C15.5807 15.8508 15.3464 15.9703 15.0935 15.9944C14.8406 16.0185 14.588 15.9454 14.387 15.79L14.293 15.707L11.293 12.707C11.1376 12.5514 11.0378 12.349 11.009 12.131L11 12V7C11 6.73478 11.1054 6.48043 11.2929 6.29289C11.4804 6.10536 11.7348 6 12 6Z" fill="#003C4E"/>
          </svg>



              
              {/* Input with placeholder */}
              <input
                type="text"
                placeholder="Seletc Timing"
                className={` ml-3 flex-grow outline-none`}
              />
              
              {/* Dropdown Icon */}
              <svg className="mr-2 " width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 7.5L9.37484 16.8748L18.7497 7.5H0Z" fill="#003C4E"/>
              </svg>
              <svg className="  " width="72" height="36" viewBox="0 0 72 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="72" height="35" rx="18" fill="#3396FF"/>
              <circle cx="54" cy="17" r="12" fill="#000205"/>
              </svg>


            </div>
          </div>
          {/* Input Field 4 */}
          <div className="mb-4 relativen">
            <div className={`${styles.input1} flex items-center`}>
              {/* Pencil Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 3V2C1.73478 2 1.48043 2.10536 1.29289 2.29289C1.10536 2.48043 1 2.73478 1 3H2ZM13 3H14C14 2.73478 13.8946 2.48043 13.7071 2.29289C13.5196 2.10536 13.2652 2 13 2V3ZM13 9V8C12.7348 8 12.4804 8.10536 12.2929 8.29289C12.1054 8.48043 12 8.73478 12 9H13ZM2 4H13V2H2V4ZM12 3V19H14V3H12ZM3 17V3H1V17H3ZM13 10H18V8H13V10ZM21 13V17H23V13H21ZM14 19V9H12V19H14ZM18.707 19.707C18.5195 19.8945 18.2652 19.9998 18 19.9998C17.7348 19.9998 17.4805 19.8945 17.293 19.707L15.879 21.121C16.4416 21.6834 17.2045 21.9994 18 21.9994C18.7955 21.9994 19.5584 21.6834 20.121 21.121L18.707 19.707ZM17.293 18.293C17.4805 18.1055 17.7348 18.0002 18 18.0002C18.2652 18.0002 18.5195 18.1055 18.707 18.293L20.121 16.879C19.5584 16.3166 18.7955 16.0006 18 16.0006C17.2045 16.0006 16.4416 16.3166 15.879 16.879L17.293 18.293ZM6.707 19.707C6.51947 19.8945 6.26516 19.9998 6 19.9998C5.73484 19.9998 5.48053 19.8945 5.293 19.707L3.879 21.121C4.44158 21.6834 5.20451 21.9994 6 21.9994C6.79549 21.9994 7.55842 21.6834 8.121 21.121L6.707 19.707ZM5.293 18.293C5.48053 18.1055 5.73484 18.0002 6 18.0002C6.26516 18.0002 6.51947 18.1055 6.707 18.293L8.121 16.879C7.55842 16.3166 6.79549 16.0006 6 16.0006C5.20451 16.0006 4.44158 16.3166 3.879 16.879L5.293 18.293ZM18.707 18.293C18.903 18.488 19 18.743 19 19H21C21 18.234 20.707 17.464 20.121 16.879L18.707 18.293ZM19 19C18.9999 19.2652 18.8946 19.5195 18.707 19.707L20.121 21.121C20.6836 20.5585 20.9998 19.7956 21 19H19ZM16 18H13V20H16V18ZM17.293 19.707C17.1054 19.5195 17.0001 19.2652 17 19H15C15 19.766 15.293 20.536 15.879 21.121L17.293 19.707ZM17 19C17.0001 18.7348 17.1054 18.4805 17.293 18.293L15.879 16.879C15.3164 17.4415 15.0002 18.2044 15 19H17ZM5.293 19.707C5.10545 19.5195 5.00006 19.2652 5 19H3C3 19.766 3.293 20.536 3.879 21.121L5.293 19.707ZM5 19C5.00006 18.7348 5.10545 18.4805 5.293 18.293L3.879 16.879C3.31635 17.4415 3.00017 18.2044 3 19H5ZM13 18H8V20H13V18ZM6.707 18.293C6.903 18.488 7 18.743 7 19H9C9 18.234 8.707 17.464 8.121 16.879L6.707 18.293ZM7 19C6.99994 19.2652 6.89455 19.5195 6.707 19.707L8.121 21.121C8.68365 20.5585 8.99983 19.7956 9 19H7ZM21 17C21 17.2652 20.8946 17.5196 20.7071 17.7071C20.5196 17.8946 20.2652 18 20 18V20C20.7956 20 21.5587 19.6839 22.1213 19.1213C22.6839 18.5587 23 17.7956 23 17H21ZM18 10C18.7956 10 19.5587 10.3161 20.1213 10.8787C20.6839 11.4413 21 12.2044 21 13H23C23 12.3434 22.8707 11.6932 22.6194 11.0866C22.3681 10.48 21.9998 9.92876 21.5355 9.46447C21.0712 9.00017 20.52 8.63188 19.9134 8.3806C19.3068 8.12933 18.6566 8 18 8V10ZM1 17C1 17.7956 1.31607 18.5587 1.87868 19.1213C2.44129 19.6839 3.20435 20 4 20V18C3.73478 18 3.48043 17.8946 3.29289 17.7071C3.10536 17.5196 3 17.2652 3 17H1Z" fill="#003C4E"/>
              </svg>


              
              {/* Input with placeholder */}
              <input
                type="text"
                placeholder="Delivery"
                className={` ml-3 flex-grow outline-none`}
              />
              
              {/* Dropdown Icon */}
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 7.5L9.37484 16.8748L18.7497 7.5H0Z" fill="#003C4E"/>
              </svg>

            </div>
          </div>

          
        </div>

        {/* Right Column (40%) - Buttons and Image */}
        <div className="w-[40%]">
          {/* First Row - Buttons */}
          <div className="flex space-x-4 mb-4">
            {/* Button 1 */}
            <button className="flex items-center bg-[#003C4E] text-white px-4 py-2 rounded-md hover:bg-blue-600">
              <svg 
                className="w-4 h-4 mr-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M12 4v16m8-8H4" 
                />
              </svg>
              Manage Catalog
            </button>
            
            {/* Button 2 */}
            <button className="flex items-center border-1 border-black   text-black px-4 py-2 rounded-md hover:bg-green-600">
              <svg 
                className="w-4 h-4 mr-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M12 4v16m8-8H4" 
                />
              </svg>
              Add Feeds
            </button>
          </div>
          
          {/* Second Row - Image */}
          <div className="border border-[#C1C7CD] rounded-md p-2 h-58 flex items-center justify-center">
            <img 
              src="/image1.jpg" 
              alt="Placeholder" 
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>
      </div>
  
      






    </div>
  );
};

