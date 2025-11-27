import React from 'react';
import s1 from "../assets/s1.png";
import s2 from "../assets/s2.png";
import s3 from "../assets/s3.png";

const Services = () => {
  const departments = [
    { title: "Symptoms Checker", img: s1, description: "AI-powered symptom checker that helps patients understand their health concerns and guides them to appropriate care." },
    { title: "Diagnosis Analysis", img: s2, description: "Advanced AI analysis of medical images and patient data to assist clinicians with accurate diagnosis and clinical decision support." },
    { title: "Health Tips", img: s3, description: "Personalized health recommendations and wellness tips based on individual health profiles and medical history." },
  ];

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover how we integrate vocational training and career support through innovative, student-focused solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center max-w-4xl mx-auto">
          {departments.map((dept, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md text-center px-6 py-10 hover:shadow-xl transition-all duration-300 w-full max-w-xs"
            >
              <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-[#62d2a2]">
                <img src={dept.img} alt={dept.title} className="w-10 h-10 object-contain" />
              </div>
              <h5 className="text-lg font-semibold text-gray-800 mb-2">{dept.title}</h5>
              <p className="text-gray-500 text-sm">
                {dept.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center mt-12">
          <a
            href="#"
            className="inline-block bg-[#62d2a2] hover:bg-[#449774] text-white font-semibold px-8 py-3 rounded-full shadow-md transition"
          >
            View All
          </a>
        </div>
    </section>
  );
};

export default Services;
