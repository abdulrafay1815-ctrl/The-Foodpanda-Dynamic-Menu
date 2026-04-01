import React, { useState } from "react";

// 1️⃣ Menu array with images
const menuItems = [
  {
    id: 1,
    name: "Chicken Biryani",
    price: 500,
    isSpicy: true,
    image: "https://i.ibb.co/2F0p3wJ/chicken-biryani.jpg",
  },
  {
    id: 2,
    name: "Vegetable Biryani",
    price: 400,
    isSpicy: false,
    image: "https://i.ibb.co/2F0p3wJ/paneer-biryani.jpg",
  },
  {
    id: 3,
    name: "Mutton Biryani",
    price: 600,
    isSpicy: true,
    image: "https://i.ibb.co/2F0p3wJ/mutton-biryani.jpg",
  },
  {
    id: 4,
    name: "Beef Biryani",
    price: 350,
    isSpicy: false,
    image: "https://i.ibb.co/2F0p3wJ/",
  },
];

// 2️⃣ MenuItem Component
function MenuItem({ item }) {
  return (
    <div
      className={`border rounded-lg overflow-hidden shadow hover:shadow-lg transition-all duration-200 ${
        item.isSpicy ? "bg-red-50" : "bg-green-50"
      }`}
    >
      <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-bold mb-1 flex items-center justify-between">
          {item.name} {item.isSpicy && <span className="text-red-500 ml-2">🔥</span>}
        </h2>
        <p className="text-gray-700 font-semibold">Price: ₹{item.price}</p>
      </div>
    </div>
  );
}

// 3️⃣ App Component
export default function App() {
  const [showNonSpicy, setShowNonSpicy] = useState(false);

  // Filter items if "Show Non-Spicy Only" clicked
  const filteredItems = showNonSpicy
    ? menuItems.filter((item) => !item.isSpicy)
    : menuItems;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Biryani Menu 🍛</h1>

      {/* Filter Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={() => setShowNonSpicy(!showNonSpicy)}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors"
        >
          {showNonSpicy ? "Show All Items" : "Show Non-Spicy Only"}
        </button>
      </div>

      {/* Grid of Menu Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <p className="text-center text-gray-500 mt-6">No items to show 😔</p>
      )}
    </div>
  );
}