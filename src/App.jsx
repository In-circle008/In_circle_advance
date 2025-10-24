import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import About from "./pages/About";
import Login from "./pages/Seller_Business/Login";
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap
import "./index.css"; // Tailwind CSS
import CreateAccount from "./pages/Seller_Business/CreateAccount";
import NotFound from "./pages/NotFound";
import OTP_Verification from "./pages/Seller_Business/OTP_Verification";
import ReadyAuth from "./pages/Seller_Business/ReadyAuth";
import ProfileSetup from "./pages/Seller_Business/ProfileSetup";
import IdentityVerification from "./pages/Seller_Business/IdentityVerification";
import PersonalDetailCNIC from "./pages/Seller_Business/PersonalDetailCNIC";
import PersonalInformation from "./pages/Seller_Business/PersonalInformation";
import SecondaryDetails from "./pages/Seller_Business/SecondaryDetails";
import Agreement from "./pages/Seller_Business/Agreement";
import ProofOfWork from "./pages/Seller_Business/ProofOfWork";

import ProfileSetupCustomer from "./pages/Customer_Business/ProfileSetup";
import IdentityVerificationCustomer from "./pages/Customer_Business/IdentityVerification";
import PersonalDetailCNICCustomer from "./pages/Customer_Business/PersonalDetailCNIC";
import PersonalInformationCustomer from "./pages/Customer_Business/PersonalInformation";
import PersonalInformationCustomer2 from "./pages/Customer_Business/PersonalInformation2";
import AgreementCustomer from "./pages/Customer_Business/Agreement";
import ProofOfBusiness from "./pages/Customer_Business/ProofOfBusiness";
import ProfileSetupMainCustomer from "./pages/Customer_Business/ProfileSetupMain";
import BusinessVerification from "./pages/Customer_Business/BusinessVerification";
import BusinessInformation from "./pages/Customer_Business/BusinessInformation";
import BusinessVerificationFrom from "./pages/Customer_Business/BusinessVerificationFrom";
import AgreementBusinessVerification from "./pages/Customer_Business/AgreementBusinessVerification";
import BussinessListing from "./pages/Category/Business/List";
import ProductListing from "./pages/Category/Product/List";

import MainLayout from "./pages/Layout/MainLayout";
import Desktop29 from "./pages/Desktop/Desktop29";
import Desktop28 from "./pages/Desktop/Desktop28";
import BusinessPage from "./pages/Category/Business/BusinessPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Desktop29 />} />
          {/* Business Registration and Verification */}
          <Route path="desktop28" element={<Desktop28 />} />
          <Route path="listing" element={<BussinessListing />} />

          {/* Catagory->Product->listview */}
          <Route path="product_listing" element={<ProductListing />} />

          {/* Catagory->Product->listview */}
          <Route path="business_page" element={<BusinessPage />} />
        </Route>

        {/* <Route path="/" element={<Home />} /> */}
        {/* <Route path="/" element={<CreateAccount />} /> */}
        <Route path="/about" element={<About />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp-verification" element={<OTP_Verification />} />
        <Route path="/ready-auth" element={<ReadyAuth />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />
        <Route
          path="/identity-verification"
          element={<IdentityVerification />}
        />
        <Route path="/personal-detail-cnic" element={<PersonalDetailCNIC />} />
        <Route path="/personal-information" element={<PersonalInformation />} />
        <Route path="/secondary-details" element={<SecondaryDetails />} />
        <Route path="/agreement" element={<Agreement />} />
        <Route path="/proof-of-work" element={<ProofOfWork />} />

        {/* Customer_Business Routes */}
        <Route
          path="/customer/profile-setup"
          element={<ProfileSetupCustomer />}
        />
        <Route
          path="/customer/identity-verification"
          element={<IdentityVerificationCustomer />}
        />
        <Route
          path="/customer/personal-detail-cnic"
          element={<PersonalDetailCNICCustomer />}
        />
        <Route
          path="/customer/personal-information"
          element={<PersonalInformationCustomer />}
        />
        <Route
          path="/customer/personal-information2"
          element={<PersonalInformationCustomer2 />}
        />
        <Route path="/customer/agreement" element={<AgreementCustomer />} />
        <Route
          path="/customer/proof-of-business"
          element={<ProofOfBusiness />}
        />

        <Route
          path="/customer/profile-setup-main"
          element={<ProfileSetupMainCustomer />}
        />
        <Route
          path="/customer/business-verification"
          element={<BusinessVerification />}
        />
        <Route
          path="/customer/business-information"
          element={<BusinessInformation />}
        />
        <Route
          path="/customer/business-verification-from"
          element={<BusinessVerificationFrom />}
        />
        <Route
          path="/customer/agreement-business-verification"
          element={<AgreementBusinessVerification />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
