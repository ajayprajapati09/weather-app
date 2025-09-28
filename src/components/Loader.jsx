import React from "react";

function Loader() {
  return (
    <div className="mt-4 flex justify-center">
      <div className="animate-spin border-4 border-t-transparent border-blue-500 rounded-full w-8 h-8"></div>
    </div>
  );
}

export default Loader;
