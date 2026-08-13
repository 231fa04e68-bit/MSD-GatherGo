import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { NotificationProvider } from './context/NotificationContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import AccountSettings from './pages/AccountSettings';
import PrivacySettings from './pages/PrivacySettings';
import HelpSupport from './pages/HelpSupport';
import HotelsList from './pages/HotelsList';
import HotelDetails from './pages/HotelDetails';
import BookingForm from './pages/BookingForm';
import BookingDetail from './pages/BookingDetail';
import WeddingPlanning from './pages/WeddingPlanning';
import EventDecor from './pages/EventDecor';
import PhotographyServices from './pages/PhotographyServices';
import CateringServices from './pages/CateringServices';
import CateringOptions from './pages/CateringOptions';
import FoodCategories from './pages/FoodCategories';
import FoodItems from './pages/FoodItems';
import SearchResults from './pages/SearchResults';
import Payment from './pages/Payment';

const AppRoutes = () => {
  const { isAuthenticated } = useApp();

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      
      {/* Protected Routes - require authentication */}
      <Route 
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/account" element={<AccountSettings />} />
        <Route path="/settings/privacy" element={<PrivacySettings />} />
        <Route path="/settings/help" element={<HelpSupport />} />
        <Route path="/venues/marriage" element={<HotelsList type="marriage" />} />
        <Route path="/venues/party" element={<HotelsList type="party" />} />
        <Route path="/venues/corporate" element={<HotelsList type="corporate" />} />
        <Route path="/venues/birthday" element={<HotelsList type="birthday" />} />
        <Route path="/venue/:hotelName" element={<HotelDetails />} />
        <Route path="/booking/:hotelName" element={<BookingForm />} />
        <Route path="/booking-detail/:id" element={<BookingDetail />} />
        <Route path="/wedding-planning" element={<WeddingPlanning />} />
        <Route path="/event-decor" element={<EventDecor />} />
        <Route path="/photography" element={<PhotographyServices />} />
        <Route path="/catering" element={<CateringServices />} />
        <Route path="/catering/:style" element={<CateringOptions />} />
        <Route path="/catering/:style/:type" element={<FoodCategories />} />
        <Route path="/catering/:style/:type/:category" element={<FoodItems />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/payment" element={<Payment />} />
      </Route>
    </Routes>
  );
};

function App() {
  return (
    <NotificationProvider>
      <AppProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AppProvider>
    </NotificationProvider>
  );
}

export default App;
