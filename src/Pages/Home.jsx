import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const getTypeColor = (type) => {
  const colors = {
    Grass: "bg-green-100 text-green-800 border border-green-200",
    Poison: "bg-purple-100 text-purple-800 border border-purple-200",
    Fire: "bg-red-100 text-red-800 border border-red-200",
    Water: "bg-blue-100 text-blue-800 border border-blue-200",
    Flying: "bg-sky-100 text-sky-800 border border-sky-200",
    Ice: "bg-cyan-100 text-cyan-800 border border-cyan-200",
    Psychic: "bg-pink-100 text-pink-800 border border-pink-200",
    Ground: "bg-orange-100 text-orange-800 border border-orange-200",
    Rock: "bg-zinc-100 text-zinc-800 border border-zinc-200",
    Electric: "bg-teal-100 text-teal-800 border-teal-200",
    Dragon: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Fighting: "bg-red-100 text-red-800 border-red-200",
    Bug: "bg-amber-100 text-amber-800 border-amber-200",
    default: "bg-gray-100 text-gray-800 border border-gray-200",
  };
  return colors[type] || colors.default;
};

function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/pokemon")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Pokemon CRUD App
      </h2>
      <div>
        <Link
          to="/create"
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md my-6 inline-block shadow-sm transition-all"
        >
          Add New Pokemon
        </Link>
      </div>

      <div className="overflow-x-auto shadow-2xl rounded-lg border border-gray-200">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Img
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Height
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Weight
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Weaknesses
              </th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr
                key={item.id || index}
                className="hover:bg-blue-50 transition-colors "
              >
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700 w-10">
                  {item.id}
                </td>

                <td className="px-4 py-4 whitespace-nowrap">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-10 h-10 object-contain bg-gray-50 rounded-lg border border-gray-100 p-1 "
                  />
                </td>

                <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                  {item.name}
                </td>

                <td className="px-4 py-4 whitespace-nowrap text-sm">
                  <div className="flex flex-wrap gap-1">
                    {item.type?.map((t, idx) => (
                      <span
                        key={idx}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${getTypeColor(t)}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                  {item.height}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-600">
                  {item.weight}
                </td>

                <td className="px-4 py-4 text-xs text-gray-600 max-w-37.5 leading-tight">
                  {item.weaknesses?.join(", ")}
                </td>

                <td className="px-4 py-4 whitespace-nowrap text-sm text-center bg-gray-50/50">
                  <div className="flex justify-center gap-2">
                    <Link
                      to={`/update/${item.id}`}
                      className="px-3 py-1 bg-blue-400 hover:bg-blue-600 text-white text-xs rounded shadow-sm transition-colors"
                    >
                      Update
                    </Link>
                    <button className="px-3 py-1 bg-red-400 hover:bg-red-600 text-white text-xs rounded shadow-sm transition-colors">
                      Delete
                    </button>

                    <Link
                      to={`/read/${item.id}`}
                      className="px-3 py-1 bg-gray-400 hover:bg-gray-600 text-white text-xs rounded shadow-sm transition-colors"
                    >
                      Read
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;
