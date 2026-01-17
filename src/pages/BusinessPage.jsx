import React from 'react';
import { Link } from 'react-router-dom';

const BusinessPage = () => { 
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800 p-8">
      <div className="max-w-3xl text-center bg-white p-10 rounded-lg shadow-xl animate-fade-in-up">
        <h1 className="text-5xl font-extrabold text-blue-700 mb-6">
          Grow Your Business with OLXish
        </h1>
        <p className="text-lg leading-relaxed mb-8">
          Unlock the full potential of your business by advertising on OLXish.
          Reach millions of potential customers, gain valuable insights with our advanced analytics,
          and streamline your sales process. Whether you're a small local shop or a large enterprise,
          OLXish offers tailored solutions to help you succeed.
        </p>
        <ul className="text-left text-gray-700 list-disc list-inside mb-8 space-y-2 text-md">
          <li>Access a vast and engaged user base across multiple categories.</li>
          <li>Benefit from targeted advertising options to reach your ideal customers.</li>
          <li>Easy-to-use platform for managing your listings and inquiries.</li>
          <li>Dedicated support to help you maximize your advertising impact.</li>
          <li>Competitive pricing and flexible plans for every budget.</li>
        </ul>
        <Link
          to="/post-ad"
          className="bg-green-600 text-white px-8 py-4 rounded-full text-xl font-semibold
                     hover:bg-green-700 transition duration-300 shadow-lg transform hover:scale-105 mr-4"
        >
          Post Your First Business Ad
        </Link>
        <Link
          to="/"
          className="text-blue-600 px-8 py-4 text-xl font-semibold hover:underline transition duration-300"
        >
          Back to Homepage
        </Link>
      </div>
    </div>
  );
};

export default BusinessPage;


const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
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
.animate-fade-in-up {
  animation: fade-in-up 0.6s ease-out forwards;
  opacity: 0;
}
`;
document.head.appendChild(styleSheet);