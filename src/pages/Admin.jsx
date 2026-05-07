import { useEffect, useState } from "react";
import {
  getUniversities,
  saveUniversities,
  getCourses,
  saveCourses,
} from "../data/storage";

function Admin() {
  const [universities, setUniversities] = useState([]);
  const [courses, setCourses] = useState([]);

  const [uniForm, setUniForm] = useState({
    name: "",
    location: "",
    description: "",
  });

  const [courseForm, setCourseForm] = useState({
    name: "",
    duration: "",
    university: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    setUniversities(getUniversities());
    setCourses(getCourses());
  }, []);

  // ADD UNIVERSITY
  const handleAddUniversity = () => {
    if (
      !uniForm.name.trim() ||
      !uniForm.location.trim() ||
      !uniForm.description.trim()
    ) {
      setError("Please fill all university fields");
      return;
    }

    const updated = [...universities, uniForm];

    setUniversities(updated);
    saveUniversities(updated);

    setUniForm({
      name: "",
      location: "",
      description: "",
    });

    setError("");
  };

  // ADD COURSE
  const handleAddCourse = () => {
    if (
      !courseForm.name.trim() ||
      !courseForm.duration.trim() ||
      !courseForm.university.trim()
    ) {
      setError("Please fill all course fields");
      return;
    }

    const updated = [...courses, courseForm];

    setCourses(updated);
    saveCourses(updated);

    setCourseForm({
      name: "",
      duration: "",
      university: "",
    });

    setError("");
  };

  // DELETE UNIVERSITY
  const deleteUniversity = (index) => {
    const updated = universities.filter(
      (_, i) => i !== index
    );

    setUniversities(updated);
    saveUniversities(updated);
  };

  // DELETE COURSE
  const deleteCourse = (index) => {
    const updated = courses.filter(
      (_, i) => i !== index
    );

    setCourses(updated);
    saveCourses(updated);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 text-center">
          <h1 className="text-5xl font-black text-slate-800">
            Admin Panel
          </h1>

          <p className="mt-4 text-slate-500 text-lg">
            Add and manage universities and courses
          </p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-300 text-red-600 px-5 py-4 rounded-2xl mb-8">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-10">
          {/* UNIVERSITY SECTION */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-3xl font-bold mb-8 text-blue-700">
              Add University
            </h2>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="University Name"
                value={uniForm.name}
                onChange={(e) =>
                  setUniForm({
                    ...uniForm,
                    name: e.target.value,
                  })
                }
                className="w-full px-5 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Location"
                value={uniForm.location}
                onChange={(e) =>
                  setUniForm({
                    ...uniForm,
                    location: e.target.value,
                  })
                }
                className="w-full px-5 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                rows="4"
                placeholder="Description"
                value={uniForm.description}
                onChange={(e) =>
                  setUniForm({
                    ...uniForm,
                    description: e.target.value,
                  })
                }
                className="w-full px-5 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={handleAddUniversity}
                className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-4 rounded-2xl font-semibold"
              >
                Add University
              </button>
            </div>

            {/* UNIVERSITY LIST */}
            <div className="mt-10 space-y-4">
              {universities.length === 0 ? (
                <p className="text-slate-500">
                  No universities added yet.
                </p>
              ) : (
                universities.map((uni, index) => (
                  <div
                    key={index}
                    className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex justify-between items-start"
                  >
                    <div>
                      <h3 className="font-bold text-lg text-slate-800">
                        {uni.name}
                      </h3>

                      <p className="text-slate-500 mt-1">
                        {uni.location}
                      </p>

                      <p className="text-slate-600 mt-2 text-sm">
                        {uni.description}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        deleteUniversity(index)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* COURSE SECTION */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-3xl font-bold mb-8 text-indigo-700">
              Add Course
            </h2>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Course Name"
                value={courseForm.name}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    name: e.target.value,
                  })
                }
                className="w-full px-5 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <input
                type="text"
                placeholder="Duration"
                value={courseForm.duration}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    duration: e.target.value,
                  })
                }
                className="w-full px-5 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <input
                type="text"
                placeholder="Linked University"
                value={courseForm.university}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    university: e.target.value,
                  })
                }
                className="w-full px-5 py-4 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <button
                onClick={handleAddCourse}
                className="w-full bg-indigo-600 hover:bg-indigo-700 transition text-white py-4 rounded-2xl font-semibold"
              >
                Add Course
              </button>
            </div>

            {/* COURSE LIST */}
            <div className="mt-10 space-y-4">
              {courses.length === 0 ? (
                <p className="text-slate-500">
                  No courses added yet.
                </p>
              ) : (
                courses.map((course, index) => (
                  <div
                    key={index}
                    className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex justify-between items-start"
                  >
                    <div>
                      <h3 className="font-bold text-lg text-slate-800">
                        {course.name}
                      </h3>

                      <p className="text-slate-500 mt-1">
                        {course.duration}
                      </p>

                      <p className="text-indigo-600 mt-2 text-sm font-medium">
                        {course.university}
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        deleteCourse(index)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;