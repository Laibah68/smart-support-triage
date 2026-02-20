import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function CreateTicket() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await API.post("tickets/", { title, description });
      setMessage(res.data.message); 
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      setMessage("Error creating ticket"); 
    }
  };

  const handleBack = () => {
    navigate("/");
  };

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-start pt-10 relative">
      
      <button
        onClick={handleBack}
        className="absolute top-4 right-4 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition z-50"
      >
        Back
      </button>

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg mt-10">
        <h2 className="text-2xl font-bold mb-6 text-center">Create Ticket</h2>

        <input
          className="w-full border p-3 mb-4 rounded-lg"
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="w-full border p-3 mb-4 rounded-lg"
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
        >
          Submit
        </button>

        {message && (
          <p className="mt-4 text-center font-bold text-blue-600">{message}</p>
        )}
      </div>
    </div>
  );
}

export default CreateTicket;