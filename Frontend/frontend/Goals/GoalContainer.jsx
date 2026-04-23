import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";
import { useState } from "react";
import axios from "axios";

function GoalContainer() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    deadline: "",
    category: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    axios.post("http://localhost:3001/goaldata", formData)
      .then(result => {
        console.log(result);
        setFormData({ title: "", description: "", deadline: "", category: "" });
      })
      .catch(err => console.log(err));
  }

  return (
    <div className="px-20 bg-gray-50 min-h-screen text-black">
      <Navbar />

      <div className="flex flex-row gap-10">
        {/* Sidebar */}
        <div className="w-60 min-h-[90vh] bg-white p-5 rounded-xl shadow-md flex flex-col gap-4 font-medium text-lg">
          <Link to="/goals" className="hover:text-purple-700 hover:font-semibold">Add Goals</Link>
          <Link to="/mygoals" className="hover:text-purple-700 hover:font-semibold">My Goals</Link>
        </div>

        {/* Main content */}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold mb-6">Make Your Goal</h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-xl shadow-md max-w-2xl"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-col">
                <label className="font-medium text-lg mb-1">Title</label>
                <input
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter goal title"
                  required
                  className="border-2 p-2 rounded-lg"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-medium text-lg mb-1">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter goal description..."
                  required
                  className="border-2 p-2 rounded-lg resize-none"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-medium text-lg mb-1">Deadline</label>
                <input
                  name="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={handleChange}
                  required
                  className="border-2 p-2 rounded-lg"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-medium text-lg mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="border-2 p-2 rounded-lg"
                >
                  <option value="" disabled>Select Category</option>
                  <option value="education">Education</option>
                  <option value="fitness">Fitness</option>
                  <option value="finance">Finance</option>
                  <option value="personal_growth">Personal Growth</option>
                  <option value="health">Health & Wellness</option>
                  <option value="mental">Mental Well-being</option>
                  <option value="career">Career & Professional</option>
                  <option value="skills">Skill Development</option>
                  <option value="habits">Habit Building</option>
                  <option value="productivity">Productivity</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="travel">Travel</option>
                  <option value="spiritual">Spiritual</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800 transition w-1/3 self-end"
              >
                Add Goal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default GoalContainer;
