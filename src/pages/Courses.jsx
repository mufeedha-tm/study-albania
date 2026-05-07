import { useState } from "react";
import CourseCard from "../components/CourseCard";
import { getCourses } from "../data/storage";

function Courses() {
  const [search, setSearch] = useState("");

  const courses = getCourses();

  // FILTER COURSES
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-indigo-700 to-blue-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black">
            Courses in Albania
          </h1>

          <p className="mt-6 text-lg text-indigo-100 max-w-3xl mx-auto leading-relaxed">
            Explore modern degree programs and career-focused
            courses offered by universities across Albania.
          </p>
        </div>
      </section>

      {/* COURSES SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        {/* TOP BAR */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-14">
          <div>
            <h2 className="text-4xl font-black text-slate-800">
              Available Courses
            </h2>

            <p className="text-slate-500 mt-3">
              Browse all programs added through the admin panel
            </p>
          </div>

          {/* SEARCH FILTER */}
          <div className="w-full lg:w-[400px]">
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-slate-300 px-6 py-4 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* TOTAL COURSES */}
        <div className="bg-white shadow-md rounded-2xl px-6 py-5 border border-slate-200 inline-flex items-center mb-12">
          <span className="text-slate-600 font-medium">
            Total Courses:
          </span>

          <span className="ml-3 text-indigo-600 text-2xl font-black">
            {filteredCourses.length}
          </span>
        </div>

        {/* EMPTY STATE */}
        {filteredCourses.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-16 text-center">
            <h3 className="text-3xl font-bold text-slate-800">
              No Courses Found
            </h3>

            <p className="text-slate-500 mt-4 text-lg">
              Add courses from the admin panel or try another
              search.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredCourses.map((course, index) => (
              <CourseCard
                key={index}
                course={course}
              />
            ))}
          </div>
        )}
      </section>

      {/* WHY CHOOSE COURSES */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-800">
              Why Choose These Courses?
            </h2>

            <p className="text-slate-500 mt-4 text-lg">
              Industry-focused learning for global opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* CARD 1 */}
            <div className="bg-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-3xl">
                🚀
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mt-6">
                Career Focused
              </h3>

              <p className="text-slate-600 mt-4 leading-relaxed">
                Programs are designed to help students build
                strong career-ready skills.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="bg-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl">
                🌍
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mt-6">
                International Recognition
              </h3>

              <p className="text-slate-600 mt-4 leading-relaxed">
                Many universities offer globally recognized
                certifications and degrees.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl">
                💡
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mt-6">
                Practical Learning
              </h3>

              <p className="text-slate-600 mt-4 leading-relaxed">
                Hands-on projects and practical education help
                students gain real-world experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Courses;