import React from "react";

function SearchBar({ value, onChange, onSearch }) {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Enter city name"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-4 py-2 rounded-lg text-black w-full border border-gray-300"
      />
      <button
        onClick={onSearch}
        className="bg-yellow-400 px-4 py-2 rounded-lg font-semibold text-black hover:bg-yellow-500"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
