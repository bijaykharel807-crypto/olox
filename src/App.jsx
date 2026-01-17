import React, { useState } from 'react';
import { HashRouter, Routes, Route, useNavigate, Link } from 'react-router-dom';

import HomePage from './pages/HomePage.jsx';
import ListingDetailPage from './pages/ListingDetailPage.jsx';
import BusinessPage from './pages/BusinessPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import PostAdPage from './pages/PostAdPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import NotificationsPage from './pages/NotificationsPage.jsx';
import AccountPage from './pages/AccountPage.jsx';

import WarningBanner from './components/WarningBanner.jsx';
import { mockCategories, mockFrequentSearches } from './data/mockListings.js';
import TranslatePage from './pages/TranslatePage.jsx';
const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (event) => { 
    event.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?search=${encodeURIComponent(searchTerm.trim())}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
    
      <header className="sticky top-0 z-50 bg-[#003842] text-white py-4 px-4 sm:px-6 lg:px-8 min-h-[70px] flex items-center">
        <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
     
          <Link to="/" className="flex-shrink-0 mr-8">
            <svg width="78" height="34" viewBox="0 0 78 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-auto">
              <path fillRule="evenodd" clipRule="evenodd" d="M11.6667 3.39999C5.22667 3.39999 0 8.62666 0 15.0667C0 21.5067 5.22667 26.7333 11.6667 26.7333C18.1067 26.7333 23.3333 21.5067 23.3333 15.0667C23.3333 8.62666 18.1067 3.39999 11.6667 3.39999ZM11.6667 23.3333C7.07333 23.3333 3.33333 19.5933 3.33333 15.0667C3.33333 10.54 7.07333 6.79999 11.6667 6.79999C16.26 6.79999 20 10.54 20 15.0667C20 19.5933 16.26 23.3333 11.6667 23.3333Z" fill="#00F2F2"/>
              <path d="M29 30.0667H32.3333V3.39999H29V30.0667Z" fill="#00F2F2"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M46.7333 3.39999C40.2933 3.39999 35.0667 8.62666 35.0667 15.0667C35.0667 21.5067 40.2933 26.7333 46.7333 26.7333C53.1733 26.7333 58.4 21.5067 58.4 15.0667C58.4 8.62666 53.1733 3.39999 46.7333 3.39999ZM46.7333 23.3333C42.14 23.3333 38.4 19.5933 38.4 15.0667C38.4 10.54 42.14 6.79999 46.7333 6.79999C51.3267 6.79999 55.0667 10.54 55.0667 15.0667C55.0667 19.5933 51.3267 23.3333 46.7333 23.3333Z" fill="#00F2F2"/>
              <path fillRule="evenodd" clipRule="evenodd" d="M68.5267 14.5067L74.8333 3.39999H78L71.5333 15.0667L77.9333 26.7333H74.8333L68.4267 15.0667L62.0667 26.7333H59L65.4667 15.0667L59.0667 3.39999H62.1667L68.5267 14.5067Z" fill="#00F2F2"/>
            </svg>
          </Link>

          
          <nav className="flex items-center gap-6 text-white text-sm flex-grow justify-end">
            <Link to="/chat" className="flex items-center gap-1.5 hover:text-cyan-300 transition duration-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
              Chat
            </Link>
            <Link to="/favorites" className="flex items-center hover:text-cyan-300 transition duration-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
            </Link>
            <Link to="/notifications" className="flex items-center hover:text-cyan-300 transition duration-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
            </Link>
            <Link to="/account" className="flex items-center gap-1.5 hover:text-cyan-300 transition duration-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              Your Account
            </Link>
            <Link
              to="/post-ad"
              className="bg-white text-[#003842] px-6 py-2 rounded-md font-semibold hover:bg-gray-200 transition duration-300"
            >
              Post New Ad
            </Link>
          </nav>
        </div>
      </header>

   
      <WarningBanner />

      <section className="bg-[#003842] text-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <svg className="w-12 h-12" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            
              <rect x="5" y="30" width="6" height="15" fill="#FFFFFF"/>
              <rect x="19" y="35" width="6" height="10" fill="#FFFFFF"/>
              <rect x="33" y="25" width="6" height="20" fill="#FFFFFF"/>

             
              <rect x="12" y="20" width="6" height="25" fill="#4299E1"/>

             
              <path d="M5 40 L15 25 L24 30 L35 15 L40 10" stroke="#F6E05E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/> 
             
              <circle cx="40" cy="10" r="2.5" fill="#F6E05E"/>
            </svg>
            <div>
              <p className="text-sm font-light">Grow your business on OLX!</p>
              <h2 className="text-2xl font-bold">Discover OLX's business offer</h2>
            </div>
          </div>
          <Link
            to="/business" 
            className="bg-white text-[#1a343d] px-6 py-3 rounded-md font-semibold hover:bg-gray-200 transition duration-300"
          >
            See more details
          </Link>
        </div>
      </section>

      
      <section className="bg-white py-3 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto custom-scroll-light gap-3">
          <span className="text-gray-700 font-semibold text-sm py-1 flex-shrink-0">Discover more:</span>
       
          <Link to="/?search=Vehicles" className="chip-link flex-shrink-0">
            🚗 Vehicles
          </Link>
          <Link to="/?search=Car%20loans" className="chip-link flex-shrink-0">
            💳 Car loans
          </Link>
          <Link to="/?search=Car%20dealerships%20nearby" className="chip-link flex-shrink-0">
             dealerships nearby
          </Link>
          <Link to="/?search=Home%20appliance%20repair%20services" className="chip-link flex-shrink-0">
             appliance repair services
          </Link>
          <Link to="/?search=Second-hand%20furniture" className="chip-link flex-shrink-0">
            🛋️ Second-hand furniture
          </Link>
       
        </div>
      </section>

      
      <main className="flex-grow max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/listing/:id" element={<ListingDetailPage />} />
          <Route path="/business" element={<BusinessPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/post-ad" element={<PostAdPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/translate" element={<TranslatePage />} />
        </Routes>
      </main>

      
      <section className="bg-[#e0ffea] py-12 px-4 sm:px-6 lg:px-8 mt-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-6xl font-extrabold text-[#1a343d] mb-4" style={{ fontFamily: 'Arial, sans-serif' }}>OLX</h2>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8">
            OLXish gives you the opportunity to publish free ads in most categories, for your locality and its surroundings.
            You will easily find interesting ads from Bucharest, Ilfov and other localities in the country on OLXish
            and you will be able to easily get in touch with those who published them.
            On OLXish a wide selection awaits you with job offers and services, plus apartments and rooms for rent,
            second-hand cars and mobile phones at low prices. If you want to sell something you can easily add ads,
            free in most categories. If you want to buy something, here you will be able to find the products you are
            interested in at lower prices than in any store.
          </p>
          <p className="text-gray-700 font-semibold mb-4">Join us on social networks:</p>
          <div className="flex justify-center gap-6 text-[#1a343d] text-3xl">
            <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition duration-300">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.776-3.89 1.094 0 2.24.195 2.24.195v2.46h-1.26c-1.243 0-1.63.77-1.63 1.563V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
            </Link>
            <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-600 transition duration-300">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.715.01 3.67.058 1.017.049 1.79.215 2.448.477a4.67 4.67 0 011.666.998c.45.45.817.817.998 1.666.262.657.428 1.43.477 2.448.048.955.058 1.24.058 3.67s-.01 2.715-.058 3.67c-.049 1.017-.215 1.79-.477 2.448a4.67 4.67 0 01-.998 1.666c-.45.45-.817.817-1.666.998-.657.262-1.43.428-2.448.477-.955.048-1.24.058-3.67.058s-2.715-.01-3.67-.058c-1.017-.049-1.79-.215-2.448-.477a4.67 4.67 0 01-1.666-.998c-.45-.45-.817-.817-.998-1.666-.262-.657-.428-1.43-.477-2.448-.048-.955-.058-1.24-.058-3.67s.01-2.715.058-3.67c.049-1.017.215-1.79.477-2.448a4.67 4.67 0 01.998-1.666c.45-.45.817-.817 1.666-.998.657-.262 1.43-.428 2.448-.477C9.585 2.01 9.87 2 12.315 2zm0 2.18c-2.096 0-2.336.009-3.15.048-1.127.054-1.632.227-1.996.386a2.518 2.518 0 00-.922.61c-.34.34-.61.69-.766 1.1-.157.41-.33 1.006-.386 1.996-.039.814-.048 1.054-.048 3.15s.009 2.336.048 3.15c.054 1.127.227 1.632.386 1.996a2.518 2.518 0 00.61.922c.34.34.69.61 1.1.766.41.157 1.006.33 1.996.386.814.039 1.054.048 3.15.048s2.336-.009 3.15-.048c1.127-.054 1.632-.227 1.996-.386a2.518 2.518 0 00.922-.61c.34-.34.61-.69.766-1.1.157-.41.33-1.006.386-1.996.039-.814.048-1.054.048-3.15s-.009-2.336-.048-3.15c-.054-1.127-.227-1.632-.386-1.996a2.518 2.518 0 00-.61-.922c-.34-.34-.69-.61-1.1-.766-.41-.157-1.006-.33-1.996-.386-.814-.039-1.054-.048-3.15-.048zM12.315 7a5.315 5.315 0 100 10.63 5.315 5.315 0 000-10.63zm0 2.18c-1.667 0-3.036 1.37-3.036 3.036s1.37 3.036 3.036 3.036 3.036-1.37 3.036-3.036-1.37-3.036-3.036-3.036z" clipRule="evenodd" /></svg>
            </Link>
            <Link to="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition duration-300">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.615 3.184c-3.64-1.642-12.008-1.642-15.648 0C1.127 4.872 0 7.854 0 12s1.127 7.128 3.967 8.816c3.64 1.642 12.008 1.642 15.648 0C22.873 19.128 24 16.146 24 12s-1.127-7.128-3.967-8.816zM9.545 15.586V8.414L15.65 12l-6.105 3.586z" /></svg>
            </Link>
          </div>
        </div>
      </section>

      
      <footer className="bg-gray-800 text-white py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 text-left">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                Main categories
              </h3>
              <div className="columns-2 sm:columns-3 text-sm">
                {mockCategories.map((category) => (
                  <Link
                    key={category.name}
                    to={`/?category=${encodeURIComponent(category.name)}`}
                    className="block text-gray-300 hover:text-blue-400 hover:underline mb-2 transition duration-200 break-words"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                Frequent searches
              </h3>
              <div className="columns-2 sm:columns-3 text-sm">
                {mockFrequentSearches.map((search, index) => (
                  <Link
                    key={index}
                    to={`/?search=${encodeURIComponent(search)}`}
                    className="block text-gray-300 hover:text-blue-400 hover:underline mb-2 transition duration-200 break-words"
                  >
                    {search}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          
          <div className="border-t border-gray-700 pt-6 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} OLXish Clone. All rights reserved.</p>
            <p className="mt-2">
              Built with React, TypeScript, Tailwind CSS, and Gemini API.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};




const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
.custom-scroll-light::-webkit-scrollbar {
    height: 6px;
}
.custom-scroll-light::-webkit-scrollbar-track {
    background: #f0f0f0; /* Light gray track */
    border-radius: 3px;
}
.custom-scroll-light::-webkit-scrollbar-thumb {
    background: #d1d5db; /* Gray-300 thumb */
    border-radius: 3px;
}
.custom-scroll-light::-webkit-scrollbar-thumb:hover {
    background: #9ca3af; /* Gray-400 on hover */
}

.chip-link {
  @apply bg-white text-blue-700 px-3 py-1 rounded-full shadow-sm text-xs font-medium whitespace-nowrap
         hover:bg-blue-50 hover:shadow-md transition-all duration-200 ease-in-out;
}
`;
document.head.appendChild(styleSheet);
export default App;