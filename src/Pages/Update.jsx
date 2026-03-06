import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Update() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [inputData, setInputData] = useState({
    name: "",
    type: "",
    height: "",
    weight: "",
    weaknesses: "",
  });

 
  useEffect(() => {
    axios
      .get(`http://localhost:3001/pokemon/${id}`)  
      .then((res) => {
         
        const formattedData = {
          ...res.data,
          type: Array.isArray(res.data.type) ? res.data.type.join(", ") : res.data.type,
          weaknesses: Array.isArray(res.data.weaknesses) ? res.data.weaknesses.join(", ") : res.data.weaknesses
        };
        setInputData(formattedData);
      })
      .catch((err) => console.log("Klaida kraunant:", err));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
     
    const dataToSend = {
      ...inputData,
      type: typeof inputData.type === 'string' ? inputData.type.split(",").map(s => s.trim()) : inputData.type,
      weaknesses: typeof inputData.weaknesses === 'string' ? inputData.weaknesses.split(",").map(s => s.trim()) : inputData.weaknesses
    };

    axios
      .put(`http://localhost:3001/pokemon/${id}`, dataToSend)  
      .then(() => {
        alert("Pokemon was updated!");
        navigate("/");
      })
      .catch(err => console.log("Klaida saugant:", err));
  };

  return (
    <div className="flex min-h-screen justify-center items-center bg-gray-100 p-4">
      <div className="w-full max-w-md border bg-gray-600 text-white p-8 rounded-lg shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-center">Update Pokemon</h2>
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
                value={inputData[field.id] || ""}  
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
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Update;