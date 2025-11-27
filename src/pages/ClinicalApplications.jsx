import React from 'react';

import { motion } from 'framer-motion';

import Footer from '../componets/Footer';
import Navbar from '../componets/Navbar';

const ClinicalApplications = () => {
  const streamlitURL = "http://192.168.245.113:8501"; // Update with your Streamlit URL

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      <Navbar/>

      <main className="flex-grow container mx-auto px-4 py-10">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-blue-800 mb-12">
          Clinical Applications
        </h1>

        {/* Section A: AI-Assisted Diagnosis */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8 mb-16"
        >
          <h2 className="text-3xl font-semibold text-green-700 mb-4">
            A. AI-Assisted Diagnosis (Image Analysis)
          </h2>
          <p className="text-gray-700 text-lg mb-2">
            <strong>Main Point:</strong> AI analyzes medical images (X-rays, MRIs, etc.) to detect diseases and abnormalities.
          </p>
          <p className="text-gray-700 text-lg">
            <strong>AI Focus:</strong> Deep Learning (CNNs) to identify patterns and anomalies in medical images.
          </p>
          <div className="mt-8 text-center">
            <a
              href={streamlitURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-full shadow-md hover:from-green-500 hover:to-blue-600 transition transform hover:scale-105"
            >
              Open AI Diagnosis Tool
            </a>
          </div>
        </motion.div>

        {/* Section B: Predictive Analytics for Disease Risk */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-3xl font-semibold text-green-700 mb-4">
            B. Predictive Analytics for Disease Risk
          </h2>
          <p className="text-gray-700 text-lg mb-2">
            <strong>Main Point:</strong> AI predicts disease risk (e.g., heart disease, diabetes) based on patient data.
          </p>
          <p className="text-gray-700 text-lg">
            <strong>AI Focus:</strong> Machine Learning (ML) models analyze medical data to assess health risks.
          </p>
          <div className="mt-8 text-center">
            <a
              href={streamlitURL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-full shadow-md hover:from-green-500 hover:to-blue-600 transition transform hover:scale-105"
            >
              Open Disease Risk Prediction
            </a>
          </div>
        </motion.div>
      </main>

      <Footer/>
    </div>
  );
};

export default ClinicalApplications;
