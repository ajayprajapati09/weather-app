import React from "react";

function ErrorMessage({ message }) {
  return (
    <div className="bg-red-500 text-white p-3 rounded-lg mt-4 text-center">
      {message}
    </div>
  );
}

export default ErrorMessage;
