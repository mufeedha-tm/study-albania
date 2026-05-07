function UniversityCard({ university }) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg"
          alt="University"
          className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
        />

        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-semibold text-blue-700 shadow">
          Albania University
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-7">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-black text-slate-800 leading-snug">
            {university.name}
          </h2>
        </div>

        {/* LOCATION */}
        <div className="flex items-center gap-2 text-blue-600 font-medium mb-4">
          <span className="text-lg">📍</span>

          <p>{university.location}</p>
        </div>

        {/* DESCRIPTION */}
        <p className="text-slate-600 leading-relaxed text-sm">
          {university.description}
        </p>

        {/* FOOTER */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-2 rounded-full">
              International
            </span>

            <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-2 rounded-full">
              Modern Campus
            </span>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl font-medium transition">
            Explore
          </button>
        </div>
      </div>
    </div>
  );
}

export default UniversityCard;