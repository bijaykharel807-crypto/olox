import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const WarningBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="bg-[#fff8e5] py-3 px-4 sm:px-6 lg:px-8 text-sm text-gray-800 flex items-center justify-between border-b border-yellow-200 shadow-sm animate-fade-in-down" role="alert" aria-live="polite">
      <div className="max-w-7xl mx-auto flex flex-grow items-center justify-between gap-4 flex-wrap">
        <p className="flex-grow text-center sm:text-left">
          Continue selling with OLX Delivery! Until you confirm some data, no new orders can be placed for your products.
        </p>
        <div className="flex items-center gap-4 flex-shrink-0">
          <Link
            to="/profile/settings/data-confirmation" 
            className="text-blue-600 font-semibold underline hover:text-blue-800 transition duration-200 whitespace-nowrap"
          >
            Confirm data now
          </Link>
          <button
            onClick={() => setIsVisible(false)}
            className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300 rounded-md p-1"
            aria-label="Close warning banner"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WarningBanner;


const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
@keyframes fade-in-down {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-down {
  animation: fade-in-down 0.4s ease-out forwards;
  opacity: 0;
}
`;
document.head.appendChild(styleSheet);