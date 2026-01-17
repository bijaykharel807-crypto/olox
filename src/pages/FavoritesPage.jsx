import React from 'react';
import { Link } from 'react-router-dom';

const FavoritesPage = () => { 
  const hasFavorites = false; 

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 text-gray-800 p-8">
      <div className="max-w-2xl text-center bg-white p-10 rounded-lg shadow-xl animate-scale-in">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Your Favorite Listings</h1>
        {hasFavorites ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
           
            <p>Display your favorite listings here...</p>
          </div>
        ) : (
          <div>
            <p className="text-lg leading-relaxed mb-6">
              You haven't added any listings to your favorites yet.
            </p>
            <p className="text-md mb-8">
              Click the <span className="font-semibold text-red-500">♡ heart icon</span> on any listing to save it for later!
            </p>
            <Link
              to="/"
              className="bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold
                         hover:bg-blue-700 transition duration-300 shadow-md transform hover:scale-105"
            >
              Browse Listings
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;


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