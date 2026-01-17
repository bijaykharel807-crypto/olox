import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';

import { mockListings } from '../data/mockListings';
import { generateGeminiResponse } from '../services/geminiService';

import * as THREE from 'three';


const ThreeDProductModel = ({ listingTitle }) => { 
  const mountRef = useRef(null);
  const animateRef = useRef(null);

  const setupScene = useCallback(() => {
    if (!mountRef.current) return;

    while (mountRef.current.firstChild) {
      mountRef.current.removeChild(mountRef.current.firstChild);
    }

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); 
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(0, 1, 1);
    scene.add(directionalLight);

    
    let geometry; 
    let material; 

    
    const hash = listingTitle.split('').reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
    const color = new THREE.Color(hash & 0x00ffffff); 

    if (listingTitle.toLowerCase().includes('phone') || listingTitle.toLowerCase().includes('electronics')) {
      geometry = new THREE.BoxGeometry(1.5, 2.5, 0.3); 
      material = new THREE.MeshPhongMaterial({ color: color });
    } else if (listingTitle.toLowerCase().includes('car') || listingTitle.toLowerCase().includes('vehicle')) {
      geometry = new THREE.BoxGeometry(2.5, 1, 1); 
      material = new THREE.MeshStandardMaterial({ color: color, metalness: 0.8, roughness: 0.4 });
    } else if (listingTitle.toLowerCase().includes('sofa') || listingTitle.toLowerCase().includes('garden')) {
      geometry = new THREE.BoxGeometry(3, 1.2, 1.5); 
      material = new THREE.MeshLambertMaterial({ color: color });
    } else {
      geometry = new THREE.SphereGeometry(1, 32, 32); 
      material = new THREE.MeshPhongMaterial({ color: color });
    }

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    camera.position.z = 4;

    const animate = () => {
      animateRef.current = requestAnimationFrame(animate);

      mesh.rotation.x += 0.005;
      mesh.rotation.y += 0.008;

      renderer.render(scene, camera);
    };

    animate();

    const onWindowResize = () => {
      if (mountRef.current) {
        const newWidth = mountRef.current.clientWidth;
        const newHeight = mountRef.current.clientHeight;
        camera.aspect = newWidth / newHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(newWidth, newHeight);
      }
    };
    window.addEventListener('resize', onWindowResize);

    return () => {
      window.removeEventListener('resize', onWindowResize);
      if (animateRef.current) {
        cancelAnimationFrame(animateRef.current);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      scene.remove(mesh);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, [listingTitle]);

  useEffect(() => {
    const cleanup = setupScene();
    return cleanup;
  }, [setupScene]);

  return <div ref={mountRef} className="w-full h-72 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden" />;
};


const ListingDetailPage = () => { 
  const { id } = useParams();
  const [listing, setListing] = useState(undefined); 
  const [aiPrompt, setAiPrompt] = useState('');
  const [chatHistory, setChatHistory] = useState([]); 
  const [loadingAi, setLoadingAi] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const foundListing = mockListings.find((l) => l.id === id);
    setListing(foundListing);
    setChatHistory([]); 
    setAiPrompt(''); 
  }, [id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleAiAsk = useCallback(async () => {
    if (!aiPrompt.trim() || !listing) return;

    const userMessage = { role: 'user', text: aiPrompt }; 
    setChatHistory((prev) => [...prev, userMessage]);
    setLoadingAi(true);
    setAiPrompt('');

    try {
      const listingContext = `
        Title: ${listing.title}
        Price: ${listing.currency} ${listing.price.toLocaleString()}
        Category: ${listing.category}
        Location: ${listing.location}
        Description: ${listing.description}
        Posted: ${listing.datePosted}
        Seller Contact: ${listing.sellerContact}
      `;
      const aiResponse = await generateGeminiResponse(aiPrompt, listingContext);
      const modelMessage = { role: 'model', text: aiResponse };
      setChatHistory((prev) => [...prev, modelMessage]);
    } catch (error) {
      const errorMessage = { 
        role: 'model',
        text: `Error: ${error instanceof Error ? error.message : 'Something went wrong with the AI.'}`,
      };
      setChatHistory((prev) => [...prev, errorMessage]);
    } finally {
      setLoadingAi(false);
    }
  }, [aiPrompt, listing]);

  if (!listing) {
    return (
      <div className="text-center p-8 text-xl text-gray-700">
        Listing not found. <Link to="/" className="text-blue-600 hover:underline">Go back to homepage</Link>.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
       
        <div className="mb-6">
          <img src={listing.imageUrl} alt={listing.title} className="w-full h-96 object-cover rounded-lg shadow-lg" />
        </div>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{listing.title}</h1>
        <p className="text-3xl font-bold text-blue-600 mb-4">
          {listing.currency} {listing.price.toLocaleString()}
        </p>

        <div className="flex items-center text-gray-600 mb-4">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
          <span className="mr-4">{listing.location}</span>
          <span className="text-sm">Posted: {listing.datePosted}</span>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-3 border-b pb-2">Description</h2>
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{listing.description}</p>

        <div className="mt-8 border-t pt-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Seller Information</h2>
          <p className="text-gray-700">Contact: <a href={`mailto:${listing.sellerContact}`} className="text-blue-600 hover:underline">{listing.sellerContact}</a></p>
          <button className="mt-4 bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition duration-300 shadow-md transform hover:scale-105">
            Call Seller
          </button>
        </div>
      </div>

      
      <div className="lg:col-span-1 flex flex-col gap-8">
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Product Visualization</h2>
          <ThreeDProductModel listingTitle={listing.title} />
          <p className="text-sm text-gray-500 mt-4 text-center">
            A dynamic 3D representation of the product category.
          </p>
        </div>

        {/* Gemini AI Chat */}
        <div className="bg-white p-6 rounded-lg shadow-md flex-grow flex flex-col">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Ask AI about this listing</h2>
          <div className="flex-grow overflow-y-auto max-h-80 mb-4 p-2 border rounded-lg bg-gray-50 custom-scrollbar">
            {chatHistory.length === 0 ? (
              <p className="text-gray-500 text-center text-sm italic">No conversation yet. Ask me anything about this listing!</p>
            ) : (
              chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`mb-2 p-2 rounded-lg max-w-[80%] ${
                    msg.role === 'user'
                      ? 'bg-blue-100 text-blue-800 self-end ml-auto'
                      : 'bg-gray-200 text-gray-800 self-start mr-auto'
                  }`}
                >
                  <p className="font-semibold text-xs mb-1">{msg.role === 'user' ? 'You' : 'AI Assistant'}</p>
                  <p className="text-sm">{msg.text}</p>
                </div>
              ))
            )}
            {loadingAi && (
              <div className="mb-2 p-2 rounded-lg bg-gray-200 text-gray-800 self-start mr-auto max-w-[80%]">
                <p className="font-semibold text-xs mb-1">AI Assistant</p>
                <div className="flex items-center">
                  <span className="dot-pulse"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="flex">
            <input
              type="text"
              className="flex-grow p-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
              placeholder="E.g., 'Is the price negotiable?'"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAiAsk();
                }
              }}
              disabled={loadingAi}
            />
            <button
              onClick={handleAiAsk}
              className="bg-blue-600 text-white px-4 py-3 rounded-r-lg hover:bg-blue-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loadingAi}
            >
              Ask
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            AI responses are generated based on the listing description.
          </p>
          <Link
            to="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline text-xs mt-2 text-center"
          >
            A paid API key from GCP is required for AI functionality.
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailPage;


const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
@keyframes dot-pulse {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}
.dot-pulse {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #60A5FA; /* Blue-400 */
  animation: dot-pulse 1.4s infinite ease-in-out;
  animation-delay: -0.24s;
}
.dot-pulse::before, .dot-pulse::after {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #60A5FA;
  animation: dot-pulse 1.4s infinite ease-in-out;
  position: absolute;
  top: 0;
}
.dot-pulse::before {
  left: -12px;
  animation-delay: -0.48s;
}
.dot-pulse::after {
  left: 12px;
}
.custom-scrollbar::-webkit-scrollbar {
    width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
    background: #cbd5e0; /* Gray-300 */
    border-radius: 3px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #a0aec0; /* Gray-400 */
}
`;
document.head.appendChild(styleSheet);