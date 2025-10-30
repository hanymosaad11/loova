import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./Components/0-header/Header";
import Banner from "./Components/1-Banner/Banner";
import PromoSection from "./Components/2-PromoSection/PromoSection";
import Promotion from "./Components/3-Promotion/Promotion";
import WinterSection from "./Components/4-WinterSection/WinterSection";
import FooterSection from "./Components/5-FooterSection/FooterSection";
import Products from "./Components/6-Products/Products";
import Categories from "./Components/7-Categories/Categories";
import Profile from "./Components/8-Profile/Profile";
import About from "./Components/9-About/About";
import Faq from "./Components/10-Faq/Faq";
import PrivacyPolicy from "./Components/11-PrivacyPolicy/PrivacyPolicy";
import Blog from "./Components/12-Blog/Blog";
import BlogSingle from "./Components/13-BlogSingle/BlogSingle";
import Contact from "./Components/14-Contact/Contact";
import Cart from "./Components/15-Cart/Cart";
import CheckoutPage from "./Components/16-CheckoutPage/CheckoutPage";
import OrderConfirmed from "./Components/17-OrderConfirmed/OrderConfirmed";
import Filed from "./Components/17-OrderConfirmed/filed";
import Error404 from "./Components/18-Error404/Error404";
import Error419 from "./Components/18-Error404/Error419";
import CompareSection from "./Components/19-CompareSection/CompareSection";
import Wishlist from "./Components/20-Wishlist/Wishlist";
import Signup from "./Components/22-Signup/Signup";
import ProductDetails from "./Components/23-ProductDetails/ProductDetails";
import Login from "./Components/22-Signup/Login";
import ProductPage from "./Components/24-ProductPage/ProductPage";
import ForgetPassword1 from "./Components/26-ForgetPassword/ForgetPassword1";
import ForgetPassword2 from "./Components/26-ForgetPassword/ForgetPassword2";
import ForgetPassword3 from "./Components/26-ForgetPassword/ForgetPassword3";
import ForgetPassword4 from "./Components/26-ForgetPassword/ForgetPassword4";
import CartPopup from "./Components/27-CartPopup/CartPopup";
import SizeChart from "./Components/28-SizeChart/SizeChart";
import PerfectSizePopup from "./Components/29-PerfectSizePopup/PerfectSizePopup";
import ProductSelector from "./Components/30-ProductSelector/ProductSelector";
import MegaMenu from "./Components/0-header/MegaMenu";
import SizeRecommendation from "./Components/SizeRecommendation/SizeRecommendation"
import SpinWheel from "./Components/SpinWheel/SpinWheel";
import SubscriptionModal from "./Components/SubscriptionModal/SubscriptionModal";

// الصفحات اللي مش عايز يظهر فيها الهيدر
const hideHeaderPaths = ["/signup", "/login"];
export default function App() {
  return (
    <>
      <Router>
        {!hideHeaderPaths.includes(location.pathname) && <Header />}

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />
                <PromoSection />
                <Promotion />
                <WinterSection />
                <FooterSection />
              </>
            }
          />
          <Route path="/products" element={<Products />} />
          <Route path="/product-page" element={<Categories />} />
          {/* <Route path="/profile" element={<Profile />} />   محذوفه */}
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/privacypolicy" element={<PrivacyPolicy />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/post/:id" element={<BlogSingle />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/checkoutpage" element={<CheckoutPage />} />

          {/* لسه هعملهاهحدد مكانها  بعدين؟ */}
          <Route path="/orderconfirmed" element={<OrderConfirmed />} />
          <Route path="/filed" element={<Filed />} />
          <Route path="/error404" element={<Error404 />} />
          <Route path="/error419" element={<Error419 />} />
          <Route path="/comparesection" element={<CompareSection />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/productdetails" element={<ProductDetails />} />
          <Route path="/productpage" element={<ProductPage />} />
          <Route path="/forgetpassword1" element={<ForgetPassword1 />} />
          <Route path="/forgetpassword2" element={<ForgetPassword2 />} />
          <Route path="/forgetpassword3" element={<ForgetPassword3 />} />
          <Route path="/forgetpassword4" element={<ForgetPassword4 />} />
          <Route path="/cartpopup" element={<CartPopup />} />
          <Route path="/sizechart" element={<SizeChart />} />
          <Route path="/perfectsizepopup" element={<PerfectSizePopup />} />
          <Route path="/productselector" element={<ProductSelector />} />
          <Route path="/MegaMenu" element={<MegaMenu />} />
          <Route path="/sizerecommendation" element={<SizeRecommendation />} />
          <Route path="/SpinWheel" element={<SpinWheel/>} />
          <Route path="/subscriptionmodal" element={<SubscriptionModal/>} />
        </Routes>
      </Router>
    </>
  );
}
