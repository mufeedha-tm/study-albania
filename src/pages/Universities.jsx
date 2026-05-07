import UniversityCard from "../components/UniversityCard";
import { getUniversities } from "../data/storage";

function Universities() {
  const universities = getUniversities();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black">
            Universities in Albania
          </h1>

          <p className="mt-6 text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Discover top universities in Albania offering
            affordable education, modern campuses, and
            international opportunities for students.
          </p>
        </div>
      </section>

      {/* UNIVERSITIES SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
          <div>
            <h2 className="text-4xl font-black text-slate-800">
              Featured Universities
            </h2>

            <p className="text-slate-500 mt-3">
              Universities added through the admin panel
            </p>
          </div>

          <div className="bg-white shadow-md rounded-2xl px-6 py-4 border border-slate-200">
            <span className="text-slate-600 font-medium">
              Total Universities:
            </span>

            <span className="ml-2 text-blue-600 font-bold text-xl">
              {universities.length}
            </span>
          </div>
        </div>

        {/* EMPTY STATE */}
        {universities.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-16 text-center">
            <h3 className="text-3xl font-bold text-slate-800">
              No Universities Yet
            </h3>

            <p className="text-slate-500 mt-4 text-lg">
              Add universities from the admin panel to display
              them here.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {universities.map((university, index) => (
              <UniversityCard
                key={index}
                university={university}
              />
            ))}
          </div>
        )}
      </section>

      {/* WHY CHOOSE SECTION */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-800">
              Why Study in Albania?
            </h2>

            <p className="text-slate-500 mt-4 text-lg">
              A modern and affordable education destination
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* CARD 1 */}
            <div className="bg-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl">
                🎓
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mt-6">
                Quality Education
              </h3>

              <p className="text-slate-600 mt-4 leading-relaxed">
                Albanian universities provide modern learning
                environments and internationally recognized
                programs.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="bg-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-3xl">
                🌍
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mt-6">
                International Opportunities
              </h3>

              <p className="text-slate-600 mt-4 leading-relaxed">
                Students gain global exposure and opportunities
                for international networking and career growth.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="bg-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-3xl">
                💰
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mt-6">
                Affordable Tuition
              </h3>

              <p className="text-slate-600 mt-4 leading-relaxed">
                Albania offers quality education with lower
                tuition fees and affordable living expenses.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Universities;