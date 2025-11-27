import React from 'react';
import { motion } from 'framer-motion'; // For scroll animation
import Navbar from '../componets/Navbar';
import Footer from '../componets/Footer';


const PatientFacingApplications = () => {
  // Use Vite env var if provided (VITE_STREAMLIT_URL), otherwise default to localhost:8501
  const streamlitURL = import.meta.env.VITE_STREAMLIT_URL || "http://localhost:8501";

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      <Navbar/>

      <main className="flex-grow container mx-auto px-4 py-10">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-800 mb-12">
          Patient-Facing Applications
        </h1>

        {/* Section A */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-16"
        >
          <h2 className="text-3xl font-semibold text-green-700 mb-4">
            A. Symptom Checker & Triage
          </h2>
          <p className="text-gray-700 text-lg mb-2">
            <strong>Main Point:</strong> An AI-powered chatbot that assesses patient symptoms and guides them to the appropriate care pathway.
          </p>
          <p className="text-gray-700 text-lg">
            <strong>AI Focus:</strong> Natural Language Processing (NLP) and Machine Learning (ML) are used to accurately interpret patient inputs and suggest the next steps.
          </p>

          {/* Button to Open Streamlit App */}
          <div className="mt-8 text-center">
            <a
              href={streamlitURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-full shadow-md hover:from-green-500 hover:to-blue-600 transition transform hover:scale-105"
            >
              Open Symptom Checker
            </a>
          </div>
        </motion.div>

        {/* Section B */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-3xl font-semibold text-green-700 mb-4">
            B. Personalized Health Recommendations
          </h2>
          <p className="text-gray-700 text-lg mb-2">
            <strong>Main Point:</strong> An AI platform providing tailored recommendations on diet, exercise, and preventive care, based on the patient's health data and lifestyle.
          </p>
          <p className="text-gray-700 text-lg">
            <strong>AI Focus:</strong> Machine Learning (ML) algorithms analyze health metrics to deliver dynamic, personalized advice.
          </p>
          <div className="mt-8 text-center">
            <a
              href={streamlitURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-full shadow-md hover:from-green-500 hover:to-blue-600 transition transform hover:scale-105"
            >
              Open Symptom Checker
            </a>
          </div>
        </motion.div>
      </main>

      <Footer/>
    </div>
  );
};

export default PatientFacingApplications;
