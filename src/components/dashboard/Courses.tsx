import React, { useState } from "react";

// -------------------------------------------
// Course Type
// -------------------------------------------
type Course = {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deadline: string;
  faculty: string;
  duration: string;
  mode: string;
  credits: number;
  prerequisites: string[];
};

// -------------------------------------------
// Sample Courses
// -------------------------------------------
const courses: Course[] = [
  {
    id: 1,
    title: "Introduction to AI",
    shortDescription: "Basics of Artificial Intelligence and machine learning.",
    fullDescription:
      "This course covers fundamental concepts in Artificial Intelligence including search algorithms, knowledge representation, and machine learning. Students will work on practical projects that simulate real-world AI applications.",
    deadline: "30th Sep 2025",
    faculty: "Dr. Aisha Singh",
    duration: "10 weeks",
    mode: "Online",
    credits: 3,
    prerequisites: ["Basic Python", "Mathematics"],
  },
  {
    id: 2,
    title: "Web Development Bootcamp",
    shortDescription: "Frontend and backend web technologies in one course.",
    fullDescription:
      "A complete guide to building modern web applications using HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB. Includes weekly assignments and a final capstone project.",
    deadline: "5th Oct 2025",
    faculty: "Prof. Ramesh Kapoor",
    duration: "12 weeks",
    mode: "Hybrid",
    credits: 4,
    prerequisites: ["Basic Programming"],
  },
  {
    id: 3,
    title: "Data Science Fundamentals",
    shortDescription: "Learn to extract insights from data.",
    fullDescription:
      "Students will explore data analysis, visualization techniques, and introductory machine learning using tools like Pandas, Matplotlib, and Scikit-Learn. Real-world datasets and hands-on labs included.",
    deadline: "15th Oct 2025",
    faculty: "Dr. Priya Mehta",
    duration: "8 weeks",
    mode: "Offline",
    credits: 3,
    prerequisites: ["Statistics", "Python"],
  },
];

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    email: "",
  });

  const handleApply = () => {
    alert(
      `✅ Application submitted for ${selectedCourse?.title}!\n\nName: ${form.name}\nRoll Number: ${form.rollNumber}\nEmail: ${form.email}`
    );
    setShowApplyModal(false);
    setForm({ name: "", rollNumber: "", email: "" });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">📚 Available Courses</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg shadow p-5 space-y-4">
            <h2 className="text-xl font-semibold text-teal-700">{course.title}</h2>
            <p className="text-gray-600 text-sm">{course.shortDescription}</p>
            <div className="flex justify-between gap-4 pt-2">
              <button
                onClick={() => {
                  setSelectedCourse(course);
                  setShowDetailsModal(true);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                View Details
              </button>
              <button
                onClick={() => {
                  setSelectedCourse(course);
                  setShowApplyModal(true);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Apply
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ----------- Course Details Modal ----------- */}
      {showDetailsModal && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-lg space-y-3">
            <h2 className="text-2xl font-bold text-teal-700">{selectedCourse.title}</h2>
            <p><strong>Description:</strong> {selectedCourse.fullDescription}</p>
            <p><strong>Deadline:</strong> {selectedCourse.deadline}</p>
            <p><strong>Faculty:</strong> {selectedCourse.faculty}</p>
            <p><strong>Duration:</strong> {selectedCourse.duration}</p>
            <p><strong>Mode:</strong> {selectedCourse.mode}</p>
            <p><strong>Credits:</strong> {selectedCourse.credits}</p>
            <p><strong>Prerequisites:</strong> {selectedCourse.prerequisites.join(", ")}</p>
            <div className="pt-3 text-right">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ----------- Apply Modal ----------- */}
      {showApplyModal && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md space-y-4">
            <h2 className="text-2xl font-bold">Apply for {selectedCourse.title}</h2>
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 rounded"
            />
            <input
              type="text"
              placeholder="Roll Number"
              value={form.rollNumber}
              onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 rounded"
            />
            <input
              type="email"
              placeholder="Email ID"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-gray-300 px-3 py-2 rounded"
            />
            <div className="flex justify-between mt-4">
              <button
                onClick={() => setShowApplyModal(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={handleApply}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
