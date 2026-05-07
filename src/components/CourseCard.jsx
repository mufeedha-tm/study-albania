function CourseCard({ course }) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      {/* TOP SECTION */}
      <div className="bg-gradient-to-r from-indigo-700 to-blue-700 p-8 text-white relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>

        <div className="relative z-10">
          <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold">
            Popular Course
          </span>

          <h2 className="text-3xl font-black mt-6 leading-snug">
            {course.name}
          </h2>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-7">
        {/* DURATION */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl">
            ⏳
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Course Duration
            </p>

            <h3 className="font-bold text-slate-800">
              {course.duration}
            </h3>
          </div>
        </div>

        {/* UNIVERSITY */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl">
            🎓
          </div>

          <div>
            <p className="text-sm text-slate-500">
              University
            </p>

            <h3 className="font-bold text-blue-700">
              {course.university}
            </h3>
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="text-slate-600 leading-relaxed text-sm">
          Gain practical skills and industry knowledge through
          modern education programs designed for international
          opportunities and career growth.
        </p>

        {/* TAGS */}
        <div className="flex flex-wrap gap-3 mt-8">
          <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-4 py-2 rounded-full">
            Career Ready
          </span>

          <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-4 py-2 rounded-full">
            International
          </span>

          <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-4 py-2 rounded-full">
            Modern Learning
          </span>
        </div>

        {/* BUTTON */}
        <button className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-semibold transition">
          View Details
        </button>
      </div>
    </div>
  );
}

export default CourseCard;