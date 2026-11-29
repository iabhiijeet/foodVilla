import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import Card from "../components/Card.jsx";
import { ShimmerUI } from "../components/ShimmerUI.jsx";
import useStatus from "../utils/useStatus.jsx";
import { LAT, LNG } from "../utils/swiggy";

// The proxy (Vite dev / Vercel rewrite) forwards /swiggy to Swiggy.
const LIST_URL = `/swiggy/dapi/restaurants/list/v5?lat=${LAT}&lng=${LNG}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`;

function flattenRestaurants(cards = []) {
  const seen = new Set();
  const result = [];

  for (const card of cards) {
    const groups = card?.card?.card?.gridElements?.infoWithStyle || {};
    for (const [key, value] of Object.entries(groups)) {
      // Only restaurant lists have { info: ... } entries; banners use imageId/action.
      if (key !== "restaurants" || !Array.isArray(value)) continue;
      for (const entry of value) {
        const info = entry?.card?.info || entry?.info;
        if (!info?.id || !info?.name || seen.has(info.id)) continue;
        seen.add(info.id);
        result.push(info);
      }
    }
  }
  return result;
}

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const isOnline = useStatus();

  const fetchRestaurants = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(LIST_URL, { timeout: 15000 });
      const cards = data?.data?.cards;
      if (!Array.isArray(cards)) throw new Error("Unexpected API response");
      const list = flattenRestaurants(cards);
      if (!list.length) throw new Error("No restaurants found in the API response");
      setRestaurants(list);
    } catch (err) {
      console.error("Error fetching Swiggy data:", err);
      setError("We couldn't load restaurants right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  // Filter live as the user types instead of requiring a button press.
  const filteredRes = useMemo(() => {
    const query = input.trim().toLowerCase();
    if (!query) return restaurants;
    return restaurants.filter((res) =>
      [res.name, ...(res.cuisines || []), res.areaName]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query)),
    );
  }, [restaurants, input]);

  if (!isOnline) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <h1 className="text-2xl font-bold text-red-500">🔴 You are offline</h1>
        <p className="text-gray-500 mt-2">Please check your internet connection.</p>
      </div>
    );
  }

  if (loading) return <ShimmerUI />;

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="text-5xl mb-4" aria-hidden="true">🍽️</div>
        <h1 className="text-2xl font-bold text-gray-800">Something went wrong</h1>
        <p className="text-gray-500 mt-2">{error}</p>
        <button
          onClick={fetchRestaurants}
          className="mt-6 bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-all shadow-lg cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col sm:flex-row items-center justify-center py-10 gap-4">
        <div className="relative w-full max-w-lg group">
          <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" />
          </svg>
          <input
            type="search"
            aria-label="Search restaurants"
            className="w-full p-4 pl-12 pr-5 text-gray-700 bg-gray-100 border-none rounded-full shadow-inner focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all duration-300 outline-none"
            placeholder="Search for restaurants, cuisines..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        {input && (
          <button
            onClick={() => setInput("")}
            className="text-orange-500 font-bold hover:underline cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      <hr className="mb-8 border-gray-100" />

      <h2 className="text-2xl font-black text-gray-800 mb-6">
        {input ? `Results for "${input}"` : "Restaurants near you"}
      </h2>

      {filteredRes.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-xl text-gray-400">No restaurants found matching "{input}"</h2>
          <button onClick={() => setInput("")} className="mt-4 text-orange-500 font-bold hover:underline cursor-pointer">
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-10">
          {filteredRes.map((info) => (
            <Card key={info.id} info={info} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
