import { useEffect, useState } from "react";
import { FaGlobe } from "react-icons/fa";

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const getCountries = async () => {
    try {
      const result = await fetch(
        "https://countriesnow.space/api/v0.1/countries"
      );
      const resData = await result.json();
      setData(resData.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getCountries();
  }, []);

  const filteredCountries = data.filter((item) =>
    item.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-green-400 text-white text-center py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Country Explorer
        </h1>
        <p className="text-lg md:text-xl opacity-90">
          Discover the world's nations and their cities
        </p>
      </div>

      <div className="max-w-xl mx-auto -mt-8 mb-8 px-4">
        <div className="bg-white rounded-lg shadow-md p-2 flex items-center gap-2">
          <FaGlobe className="text-gray-400 ml-2" />
          <input
            type="text"
            placeholder="Search countries around the world..."
            className="flex-1 p-2 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <p className="text-center text-gray-600 mt-4">
          Explore{" "}
          <span className="text-blue-600 font-semibold">
            {filteredCountries.length}
          </span>{" "}
          countries worldwide
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-6 px-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredCountries.map((country) => (
          <div
            key={country.iso3}
            className="bg-white rounded-xl shadow-sm  hover:shadow-lg transition-all duration-300 hover:scale-105 p-6 text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full">
                <FaGlobe className="text-blue-600 text-xl" />
              </div>
            </div>
            <h2 className="font-bold text-lg">{country.country}</h2>
            <p className="text-gray-500">{country.iso3}</p>
            {country.cities && country.cities.length > 0 && (
              <p className="text-sm text-muted-foreground mt-3">
                {country.cities.length} cities
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
