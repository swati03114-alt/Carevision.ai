import React, { useState } from 'react';

function Doctors() {
  const [showAll, setShowAll] = useState(false);
  const doctors = [
    { name: 'Elina Josh', img: 'd1.jpg', role: 'Cardiologist', status: 'Available' },
    { name: 'Adam View', img: 'd2.jpg', role: 'Neurologist', status: 'Available' },
    { name: 'Mia Mike', img: 'd3.jpg', role: 'Pediatrician', status: 'On Leave' },
    { name: 'Dr. Sophia Lee', img: 'd1.jpg', role: 'Dermatologist', status: 'Available' },
    { name: 'Dr. Noah Patel', img: 'd2.jpg', role: 'Orthopedic Surgeon', status: 'Available' },
    { name: 'Dr. Ava Clarke', img: 'd3.jpg', role: 'Oncologist', status: 'In Surgery' },
    { name: 'Dr. Liam Brown', img: 'd1.jpg', role: 'Psychiatrist', status: 'Available' },
    { name: 'Dr. Emma Davis', img: 'd2.jpg', role: 'Endocrinologist', status: 'Available' },
    { name: 'Dr. Lucas Martin', img: 'd3.jpg', role: 'Pulmonologist', status: 'Available' }
  ];
  const visibleDoctors = showAll ? doctors : doctors.slice(0, 6);
  return (
    <section className="py-16" style={{ backgroundColor: '#188067' }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Our Doctors</h2>
          <p className="text-white max-w-2xl mx-auto">
          CareVision.ai supports healthcare professionals with AI-assisted tools that streamline diagnosis, summarize medical records, and highlight critical patient information. By reducing manual workload and improving diagnostic accuracy, it empowers doctors to focus more on patient care and informed clinical decisions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleDoctors.map((doctor, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-xl overflow-hidden transition-transform duration-300 group"
            >
              <img
                src={`https://themewagon.github.io/orthoc/images/${doctor.img}`}
                alt={doctor.name}
                className="w-full h-80 object-cover"
              />
              <div className="p-6 text-center relative">
                {/* Social icons - hidden by default, shown on hover */}
                <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:top-[-40px] transition-all duration-500 flex space-x-4">
                  {['facebook', 'twitter', 'youtube', 'linkedin'].map((icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="text-[#188067] hover:text-blue-600"
                    >
                      <i className={`fab fa-${icon}`} aria-hidden="true"></i>
                    </a>
                  ))}
                </div>
                <h5 className="text-xl font-semibold text-gray-800 mb-1">{doctor.name}</h5>
                <h6 className="text-gray-500 text-sm mb-3">{doctor.role}</h6>
                <div className="flex items-center justify-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${doctor.status === 'Available' ? 'bg-green-100 text-green-700' : doctor.status === 'On Leave' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                    {doctor.status}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">5+ yrs exp</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="bg-[#62d2a2] hover:bg-[#2a5241] text-white font-semibold py-3 px-8 rounded-full text-lg transform transition duration-300 hover:scale-105"
            aria-expanded={showAll}
          >
            {showAll ? 'View Less' : 'View All Doctors'}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Doctors;
