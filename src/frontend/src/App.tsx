import AboutUs from "./components/AboutUs";
import Admin from "./components/Admin";
import ContactUs from "./components/ContactUs";
import Marketplace from "./components/Marketplace";
import PaymentSuccess from "./components/PaymentSuccess";
import { Route } from "./components/Router";
import UserAccount from "./components/UserAccount";
import { CartProvider } from "./contexts/CartContext";

function App() {
  return (
    <CartProvider>
      <Route path="/" element={<Marketplace />} />
      <Route path="/dashboard" element={<UserAccount />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/payment/success" element={<PaymentSuccess />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/contact" element={<ContactUs />} />
    </CartProvider>
  );
}

export default App;
