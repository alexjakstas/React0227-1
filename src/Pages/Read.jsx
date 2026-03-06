import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function Read() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3001/pokemon/${id}`)
      .then((res) => {
        const formattedData = {
          ...res.data,
          type: Array.isArray(res.data.type)
            ? res.data.type.join(", ")
            : res.data.type,
          weaknesses: Array.isArray(res.data.weaknesses)
            ? res.data.weaknesses.join(", ")
            : res.data.weaknesses,
        };
        setData(formattedData);
      })
      .catch((err) => console.log("Klaida kraunant:", err));
  }, [id]);

  if (!data)
    return <div className="p-10 text-center text-white">Loading...</div>;

  return (
    <div className="flex min-h-screen justify-center items-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-gray-600 text-white p-8 rounded-lg shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-center border-b pb-2">
          Pokemon Details
        </h2>

        <div className="space-y-3">
          <div className="flex justify-center mb-4">
            <img
              src={data.img}
              alt={data.name}
              className="w-32 h-32 object-contain bg-white rounded-lg p-2 shadow-md hover:scale-200"
            />
          </div>

          <p>
            <strong>ID:</strong> {data.id}
          </p>
          <p>
            <strong>Name:</strong> {data.name}
          </p>
          <p>
            <strong>Type:</strong> {data.type}
          </p>
          <p>
            <strong>Height:</strong> {data.height}
          </p>
          <p>
            <strong>Weight:</strong> {data.weight}
          </p>
          <p>
            <strong>Weaknesses:</strong> {data.weaknesses}
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/"
            className="bg-sky-400 hover:bg-sky-600 text-white py-2 px-6 rounded transition duration-200"
          >
            Back to List
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Read;
