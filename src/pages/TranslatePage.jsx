import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { generateGeminiResponse } from '../services/geminiService';


const TranslatePage = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('romanian'); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = useCallback(async () => {
    if (!inputText.trim()) {
      setError('Vă rugăm să introduceți text pentru traducere.');
      return;
    }

    setLoading(true);
    setTranslatedText('');
    setError('');

    try {
      const translationPrompt = `Tradu următorul text în ${targetLanguage}: "${inputText}"`;
    
      const aiResponse = await generateGeminiResponse(translationPrompt, "Acesta este un instrument de traducere generală.");
      setTranslatedText(aiResponse);
    } catch (err) {
      console.error("Eroare la traducere cu AI:", err);
      setError(`Eroare la traducere: ${err.message || 'Ceva nu a mers bine.'}`);
    } finally {
      setLoading(false);
    }
  }, [inputText, targetLanguage]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 text-gray-800 p-4 animate-fade-in-up">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">Traducere Text</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
     
          <div>
            <label htmlFor="inputText" className="block text-sm font-medium text-gray-700 mb-2">
              Text de tradus:
            </label>
            <textarea
              id="inputText"
              rows={8}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-y"
              placeholder="Introduceți textul aici..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              aria-label="Text de tradus"
            ></textarea>
          </div>

          <div>
            <label htmlFor="translatedText" className="block text-sm font-medium text-gray-700 mb-2">
              Text tradus:
            </label>
            <textarea
              id="translatedText"
              rows={8}
              className="w-full p-3 border border-gray-300 rounded-md bg-gray-100 focus:outline-none resize-y"
              readOnly
              value={translatedText}
              placeholder={loading ? 'Se traduce...' : 'Rezultatul traducerii va apărea aici...'}
              aria-label="Text tradus"
            ></textarea>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <label htmlFor="targetLanguage" className="text-sm font-medium text-gray-700">
              Traduce în:
            </label>
            <select
              id="targetLanguage"
              className="p-2 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
              aria-label="Selectează limba țintă"
              disabled={loading}
            >
              <option value="romanian">Română</option>
              <option value="english">Engleză</option>
              <option value="french">Franceză</option>
              <option value="german">Germană</option>
              <option value="spanish">Spaniolă</option>
             
            </select>
          </div>
          <button
            onClick={handleTranslate}
            className="bg-blue-600 text-white px-8 py-3 rounded-full text-lg font-semibold
                       hover:bg-blue-700 transition duration-300 shadow-md transform hover:scale-105
                       disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading ? (
              <span className="dot-pulse-light" aria-label="Se încarcă traducerea"></span>
            ) : (
              <>
                Traduce
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-4" role="alert">
            <strong className="font-bold">Eroare!</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-4 text-center">
          Această funcție utilizează API-ul Google Gemini pentru traducere.
        </p>
        <Link
            to="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline text-xs mt-2 text-center block"
          >
            Este necesară o cheie API plătită de la GCP pentru funcționalitatea AI.
          </Link>
      </div>
    </div>
  );
};

export default TranslatePage;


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

@keyframes dot-pulse-anim {
  0%, 80%, 100% {
    transform: scale(0);
  }
  40% {
    transform: scale(1);
  }
}
.dot-pulse-light {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #ffffff;
  animation: dot-pulse-anim 1.4s infinite ease-in-out;
  animation-delay: -0.24s;
  position: relative;
}
.dot-pulse-light::before, .dot-pulse-light::after {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #ffffff;
  animation: dot-pulse-anim 1.4s infinite ease-in-out;
  position: absolute;
  top: 0;
}
.dot-pulse-light::before {
  left: -12px;
  animation-delay: -0.48s;
}
.dot-pulse-light::after {
  left: 12px;
}
`;
document.head.appendChild(styleSheet);