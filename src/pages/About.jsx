function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-14 items-center">
        <div>
          <img
            src="https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg"
            alt="Students"
            className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
          />
        </div>

        <div>
          <h1 className="text-5xl font-black text-slate-800 leading-tight">
            Why Study in Albania?
          </h1>

          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Albania is becoming a popular study destination with
            affordable tuition fees, modern universities, beautiful
            landscapes, and welcoming student communities.
          </p>

          <div className="grid grid-cols-3 gap-6 mt-10">
            <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
              <h2 className="text-4xl font-black text-blue-600">
                15+
              </h2>

              <p className="mt-2 text-slate-500">
                Universities
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
              <h2 className="text-4xl font-black text-indigo-600">
                100+
              </h2>

              <p className="mt-2 text-slate-500">
                Courses
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg text-center">
              <h2 className="text-4xl font-black text-purple-600">
                10K+
              </h2>

              <p className="mt-2 text-slate-500">
                Students
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;