import React from 'react';
import { motion } from 'framer-motion';
import Footer from '../componets/Footer';
import Navbar from '../componets/Navbar';

const HospitalOperations = () => {
  // Use Vite env var if provided (VITE_STREAMLIT_URL), otherwise default to localhost:8501
  const streamlitURL = import.meta.env.VITE_STREAMLIT_URL || "http://localhost:8501";

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
     <Navbar/>

      <main className="flex-grow container mx-auto px-4 py-10">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-800 mb-12">
          Hospital Operations & Administration
        </h1>

        {/* Section A: Patient Flow Optimization */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-16"
        >
          <h2 className="text-3xl font-semibold text-green-700 mb-4">
            A. Patient Flow Optimization
          </h2>
          <p className="text-gray-700 text-lg mb-2">
            <strong>Main Point:</strong> AI predicts patient arrivals to optimize staffing and reduce wait times.
          </p>
          <p className="text-gray-700 text-lg">
            <strong>AI Focus:</strong> Time Series Analysis and Forecasting to better manage hospital flow.
          </p>
          <div className="mt-8 text-center">
            <a
              href={streamlitURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-full shadow-md hover:from-green-500 hover:to-blue-600 transition transform hover:scale-105"
            >
              Open Patient Flow Optimization
            </a>
          </div>
        </motion.div>

        {/* Section B: Medical Record Summarization */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-3xl font-semibold text-green-700 mb-4">
            B. Medical Record Summarization
          </h2>
          <p className="text-gray-700 text-lg mb-2">
            <strong>Main Point:</strong> AI summarizes patient medical records for easy access and review.
          </p>
          <p className="text-gray-700 text-lg">
            <strong>AI Focus:</strong> Natural Language Processing (NLP) for extracting key insights from records.
          </p>
          <div className="mt-8 text-center">
            <a
              href={streamlitURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-full shadow-md hover:from-green-500 hover:to-blue-600 transition transform hover:scale-105"
            >
              Open Medical Record Summarization
            </a>
          </div>
        </motion.div>
      </main>

      <Footer/>
    </div>
  );
};

export default HospitalOperations;
