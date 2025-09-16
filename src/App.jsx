import './App.css'
import { Routes, Route } from 'react-router-dom';
import MainPage from "./pages/MainPage.jsx";
import UserPage from "./pages/UserPage.jsx";
import RegionPage from "./pages/RegionPage.jsx";
import PromotionPage from "./pages/PromotionPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import ClassPage from "./pages/ClassPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import DatePage from "./pages/DatePage.jsx";
import ChannelPage from "./pages/ChannelPage.jsx";
import SalesPage from "./pages/SalesPage.jsx";

function App() {
    return (
        <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/user" element={<UserPage />} />
            <Route path="/region" element={<RegionPage />} />
            <Route path="/promotion" element={<PromotionPage />} />
            <Route path="/product" element={<ProductPage />} />
            <Route path="/class" element={<ClassPage />} />
            <Route path="/category" element={<CategoryPage />} />
            <Route path="/date" element={<DatePage />} />
            <Route path="/channel" element={<ChannelPage />} />
            <Route path="/sales" element={<SalesPage />} />
        </Routes>
    )
}

export default App;
