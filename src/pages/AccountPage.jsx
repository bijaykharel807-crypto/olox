import React from 'react';
import { Link } from 'react-router-dom';

const AccountPage = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 text-gray-800 p-8">
      <div className="max-w-2xl text-center bg-white p-10 rounded-lg shadow-xl animate-scale-in">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Your Account</h1>
        <p className="text-lg leading-relaxed mb-6">
          This is your personal account dashboard. From here, you can manage your listings, settings, and more.
        </p>
        <p className="text-md mb-8">
          Explore your profile options:
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/post-ad"
            className="bg-green-600 text-white px-6 py-3 rounded-full text-lg font-semibold
                       hover:bg-green-700 transition duration-300 shadow-md transform hover:scale-105"
          >
            My Ads
          </Link>
          <Link
            to="/favorites"
            className="bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold
                       hover:bg-blue-700 transition duration-300 shadow-md transform hover:scale-105"
          >
            My Favorites
          </Link>
          <Link
            to="/settings" 
            className="bg-gray-700 text-white px-6 py-3 rounded-full text-lg font-semibold
                       hover:bg-gray-800 transition duration-300 shadow-md transform hover:scale-105"
          >
            Settings
          </Link>
        </div>
        <p className="mt-8 text-sm text-gray-500">
          Not {window.localStorage.getItem('username') || 'logged in'}? <Link to="/login" className="text-blue-600 hover:underline">Log out</Link>
        </p>
      </div>
    </div>
  );
};

export default AccountPage;


const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
.animate-scale-in {
  animation: scale-in 0.4s ease-out forwards;
  opacity: 0;
}
`;
document.head.appendChild(styleSheet);