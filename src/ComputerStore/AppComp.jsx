import { BrowserRouter, Route, Routes } from "react-router-dom";
import AboutPage from "./AboutPage";
import CartPage from "./CartPage";
import CheckoutPage from "./CheckoutPage";
import Home from "./Home";
import LaptopDetail from "./LaptopDetail";
import ComparePage from "./ComparePage";
import WishlistPage from "./WishlistPage";
import FinderPage from "./FinderPage";
import AccessoriesPage from "./AccessoriesPage";
import GuidesPage from "./GuidesPage";
import SupportPage from "./SupportPage";
import OrderStatusPage from "./OrderStatusPage";
import SavingsPage from "./SavingsPage";
import AccountPage from "./AccountPage";
import DealsPage from "./DealsPage";
import ReviewsPage from "./ReviewsPage";
import { CartProvider } from "./CartContext";
import SiteShell from "./SiteShell";

export default function AppComp() {
  return <CartProvider><BrowserRouter><Routes><Route element={<SiteShell />}>
    <Route path="/" element={<Home />} />
    <Route path="/laptop/:id" element={<LaptopDetail />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/checkout" element={<CheckoutPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/finder" element={<FinderPage />} />
    <Route path="/compare" element={<ComparePage />} />
    <Route path="/wishlist" element={<WishlistPage />} />
    <Route path="/accessories" element={<AccessoriesPage />} />
    <Route path="/guides" element={<GuidesPage />} />
    <Route path="/guides/:slug" element={<GuidesPage />} />
    <Route path="/support" element={<SupportPage />} />
    <Route path="/shipping" element={<SupportPage />} />
    <Route path="/returns" element={<SupportPage />} />
    <Route path="/order-status" element={<OrderStatusPage />} />
    <Route path="/savings" element={<SavingsPage />} />
    <Route path="/deals" element={<DealsPage />} />
    <Route path="/reviews" element={<ReviewsPage />} />
    <Route path="/account" element={<AccountPage />} />
    <Route path="/account/orders" element={<AccountPage />} />
    <Route path="*" element={<Home />} />
  </Route></Routes></BrowserRouter></CartProvider>;
}
