import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Create() {
  const [inputData, setInputData] = useState({
    name: "",
    type: "",
    height: "",
    weight: "",
    weaknesses: "",
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localost:3001/pokemon", inputData)
      .then(() => {
        alert("New Pokemon added");
        navigate("/");
      })
      .catch((err) => console.log(err));
  };
  return (
    <div className="flex min-h-screen justify-center items-center bg-gray-100 p-4">
      <div className="w-full max-w-md border bg-gray-600 text-white p-8 rounded-lg shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-center">Add New Pokemon</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          {[
            { id: "name", label: "Name:" },
            { id: "img", label: "Image URL:" },
            { id: "type", label: "Type:" },
            { id: "height", label: "Height:" },
            { id: "weight", label: "Weight:" },
            { id: "weaknesses", label: "Weaknesses:" },
          ].map((field) => (
            <div key={field.id} className="flex items-center">
              <label htmlFor={field.id} className="w-32 font-medium">
                {field.label}
              </label>
              <input
                type="text"
                name={field.id}
                id={field.id}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 text-white"
                onChange={(e) =>
                  setInputData({ ...inputData, [field.id]: e.target.value })
                }
                required
              />
            </div>
          ))}

          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-6 rounded-md shadow-sm transition-all duration-200 active:scale-95"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Create;
