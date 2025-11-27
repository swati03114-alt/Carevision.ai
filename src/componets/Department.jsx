import React from 'react';

function Departments() {
  const departments = [
    {
      img: 'https://themewagon.github.io/orthoc/images/s1.png',
      title: 'Cardiology',
    },
    {
      img: 'https://themewagon.github.io/orthoc/images/s2.png',
      title: 'Diagnosis',
    },
    {
      img: 'https://themewagon.github.io/orthoc/images/s3.png',
      title: 'Surgery',
    },
    {
      img: 'https://themewagon.github.io/orthoc/images/s4.png',
      title: 'First Aid',
    },
  ];

  return (
    <section className="py-20 bg-white relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 tracking-wide">Our Departments</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Asperiores sunt consectetur impedit nulla molestiae delectus repellat laborum dolores doloremque accusantium
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {departments.map((dept, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 rounded-xl shadow-md text-center px-6 py-10 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-24 h-24 mx-auto mb-5">
                <img src={dept.img} alt={dept.title} className="object-contain w-full h-full" />
              </div>
              <h5 className="text-xl font-semibold text-gray-700 mb-2">{dept.title}</h5>
              <p className="text-gray-500 text-sm">
                Fact that a reader will be distracted by the readable page when looking at its layout.
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-block bg-[#62d2a2] hover:bg-[#538b73] text-white font-semibold px-8 py-3 rounded-full shadow-md transition"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
}

export default Departments;
