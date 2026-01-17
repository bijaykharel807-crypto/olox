import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { mockListings, mockCategories } from '../data/mockListings.js'; 

const ListingCard = ({ listing }) => { 
  return (
    <Link
      to={`/listing/${listing.id}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group"
    >
      <div className="relative w-full h-48 overflow-hidden">
        <img
          src={listing.imageUrl}
          alt={listing.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          View Details
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{listing.title}</h3>
        <p className="text-xl font-bold text-blue-600 mt-1">
          {listing.currency} {listing.price.toLocaleString()}
        </p>
        <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          {listing.location}
        </p>
        <p className="text-xs text-gray-400 mt-1">Posted: {listing.datePosted}</p>
      </div>
    </Link>
  );
};

const HomePage = () => { 
  const [filteredListings, setFilteredListings] = useState(mockListings); 
  const [activeCategory, setActiveCategory] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const searchTerm = queryParams.get('search')?.toLowerCase() || '';

    let currentListings = mockListings;

    if (activeCategory) {
      currentListings = currentListings.filter(listing => listing.category === activeCategory);
    }

    if (searchTerm) {
      currentListings = currentListings.filter(
        (listing) =>
          listing.title.toLowerCase().includes(searchTerm) ||
          listing.description.toLowerCase().includes(searchTerm) ||
          listing.location.toLowerCase().includes(searchTerm) ||
          listing.category.toLowerCase().includes(searchTerm)
      );
    }
    setFilteredListings(currentListings);
  }, [activeCategory, location.search]);

  const handleCategoryClick = (categoryName) => { 
    setActiveCategory(prev => (prev === categoryName ? null : categoryName));
  };

  return (
    <div className="container mx-auto">
      
      <section className="mb-8 p-4 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Browse Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {mockCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              className={`flex flex-col items-center p-3 rounded-lg text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition duration-300 transform hover:scale-105 ${
                activeCategory === category.name ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-500' : 'bg-gray-50'
              }`}
            >
              <span className="text-3xl mb-2">{category.icon}</span>
              <span className="text-sm font-medium text-center">{category.name}</span>
            </button>
          ))}
        </div>
      </section>

      
      <section className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="bg-white rounded-lg shadow-md flex flex-col md:flex-row items-stretch overflow-hidden">
          
          <div
            className="relative flex-1 bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center p-6 min-h-[180px] md:min-h-0"
            style={{
              backgroundImage: 'url(https://picsum.photos/seed/3dconverter/800/400)', // Placeholder image
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-700/60 via-purple-700/60 to-pink-700/60 flex flex-col items-center justify-center p-4">
              <h3 className="text-white text-3xl font-bold mb-2 text-center drop-shadow-lg">2D to 3D Converter</h3>
              <div className="flex items-center gap-4 text-white text-opacity-80">
                <svg className="w-8 h-8 drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354l-7.793 7.793a1 1 0 00-.293.707V19a2 2 0 002 2h10a2 2 0 002-2v-6.146a1 1 0 00-.293-.707L12 4.354z"></path></svg>
                <span className="text-2xl drop-shadow-md">+</span>
                <svg className="w-8 h-8 drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7m-9 4h-2m2 4h-2m2-8h-2m2 12h-2m4 0h2m-2-4h2m-2-8h2m0 16a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h14a2 2 0 012 2v10z"></path></svg>
              </div>
            </div>
            <div className="absolute bottom-3 left-3 bg-white/20 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm">
              TRIPO
            </div>
          </div>

          <div className="flex-1 p-6 flex flex-col justify-center items-start text-gray-800">
            <h3 className="text-2xl font-bold mb-2">Text/Image to 3D</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Simplify 3D model creation with AI. Enhance productivity and reduce workload.
            </p>
            <Link
              to="https://tripod-ai-example.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-6 py-3 rounded-full text-lg font-semibold
                         hover:bg-blue-700 transition duration-300 shadow-lg transform hover:scale-105 flex items-center gap-2"
            >
              Sign Up
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </Link>
            <p className="text-xs text-gray-500 mt-3">TRIPO 3D</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-6 animate-fade-in-up">Featured Listings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.length > 0 ? (
            filteredListings.map((listing, index) => (
              <div
                key={listing.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ListingCard listing={listing} />
              </div>
            ))
          ) : (
            <p className="text-gray-600 text-lg col-span-full text-center">No listings found matching your criteria.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;


const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in {
  animation: fade-in 0.5s ease-out forwards;
  opacity: 0; /* Initial state */
}
.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out forwards;
  opacity: 0;
}
`;
document.head.appendChild(styleSheet);