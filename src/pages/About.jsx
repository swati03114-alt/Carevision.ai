import React from 'react';
import aboutImage from '../assets/about-img.png'; // Make sure this is correctly placed in /src/assets

function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-12">
        
        {/* Image */}
        <div className="w-full md:w-1/2">
          <img
            src={aboutImage}
            alt="Doctor"
            className="w-full h-auto rounded-2xl shadow-xl object-cover"
          />
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 text-left">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            ABOUT <span className="text-green-600">US</span>
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed text-lg">
          CareVision.ai is an innovative AI-powered healthcare platform designed to enhance clinical efficiency, empower patients, and optimize hospital operations through intelligent automation. Leveraging the capabilities of advanced Generative AI and custom-trained models, CareVision.ai offers a comprehensive suite of tools including symptom checkers, AI-assisted diagnosis, personalized health recommendations, medical record summarization, patient flow prediction, and fraud detection. With a focus on accuracy, privacy, and accessibility, our mission is to make healthcare smarter, faster, and more personalized — for everyone. Experience the future of healthcare with CareVision.ai.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
