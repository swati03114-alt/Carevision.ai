import React from 'react';

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-start overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://html.design/demo/orthoc_html/images/hero-bg.png"
          alt="Hero Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Hero content */}
      <div className="container mx-auto px-6 z-10 relative">
        <div className="max-w-xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            WE PROVIDE BEST <br /> HEALTHCARE
          </h1>
          <p className="text-lg mb-8">
          CareVision.ai is a smart healthcare platform that uses AI to assist with symptom checking, medical image analysis, personalized health advice, and hospital management. Designed for accuracy, speed, and ease of use, it brings intelligent, patient-centric care to your fingertips.


          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero; 