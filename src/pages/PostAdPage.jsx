import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockCategories, mockListings } from '../data/mockListings.js';

const PostAdPage = () => { 
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = (event) => { 
    event.preventDefault();
    console.log('Ad submission attempt:', {
      title,
      description,
      price,
      category,
      location,
      imageFile: imageFile ? imageFile.name : 'No file',
    });
    alert('Ad posting functionality is not implemented in this demo.');
    
    setTitle('');
    setDescription('');
    setPrice('');
    setCategory('');
    setLocation('');
    setImageFile(null);
  };

  const handleImageChange = (event) => { 
    if (event.target.files && event.target.files[0]) {
      setImageFile(event.target.files[0]);
    } else {
      setImageFile(null);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl animate-fade-in-up">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">Post a New Ad</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Ad Title
            </label>
            <input
              type="text"
              id="title"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              placeholder="e.g., iPhone 15 Pro Max, Toyota Camry 2020"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              aria-label="Ad Title"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              rows={5}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              placeholder="Provide detailed information about your item..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              aria-label="Description"
            ></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                Price ({mockListings[0].currency} - example)
              </label>
              <input
                type="number"
                id="price"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                placeholder="e.g., 1200"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                min="0"
                aria-label="Price"
              />
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                id="category"
                className="w-full p-3 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                aria-label="Category"
              >
                <option value="">Select a category</option>
                {mockCategories.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.icon} {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              id="location"
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              placeholder="e.g., New York, NY"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              aria-label="Location"
            />
          </div>
          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
              Upload Image
            </label>
            <input
              type="file"
              id="image"
              accept="image/*"
              className="w-full p-3 border border-gray-300 rounded-md bg-white file:mr-4 file:py-2 file:px-4
                         file:rounded-full file:border-0 file:text-sm file:font-semibold
                         file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer transition duration-200"
              onChange={handleImageChange}
              aria-label="Upload Image"
            />
            {imageFile && <p className="text-sm text-gray-500 mt-2">Selected file: {imageFile.name}</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 text-white p-3 rounded-md font-semibold text-lg
                       hover:bg-green-700 transition duration-300 shadow-md transform hover:scale-[1.01]"
          >
            Post Ad
          </button>
        </form>
        <div className="mt-6 text-center text-sm">
          <Link to="/" className="text-blue-600 hover:underline">
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostAdPage;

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