import { Link } from "react-router-dom";
import { getUniversities } from "../data/storage";
import UniversityCard from "../components/UniversityCard";

function Home() {
  const universities = getUniversities();

  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-black leading-tight">
              Study in Albania
            </h1>

            <p className="mt-6 text-lg text-blue-100 leading-relaxed">
              Explore top universities, affordable education,
              and global opportunities in Albania.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <Link
                to="/universities"
                className="bg-white text-blue-700 px-6 py-3 rounded-2xl font-semibold"
              >
                Universities
              </Link>

              <Link
                to="/courses"
                className="border border-white px-6 py-3 rounded-2xl"
              >
                Courses
              </Link>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8">
            <img
              src="https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg"
              alt="Students"
              className="rounded-3xl w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* FEATURED UNIVERSITIES */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-slate-800">
            Featured Universities
          </h2>

          <p className="text-slate-500 mt-4">
            Discover universities added through the admin panel.
          </p>
        </div>

        {universities.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl text-center shadow-md">
            <p className="text-slate-500">
              No universities added yet.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {universities.slice(0, 3).map((university, index) => (
              <UniversityCard
                key={index}
                university={university}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;