import { useState } from "react";

function Dashboard() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div className="flex-1 p-10 bg-gray-100 h-screen">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-600 mb-4">
          Upload your resume and get AI-based analysis.
        </p>

        {/* File Input */}
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="mb-4"
        />

        {/* Show File Name */}
        {file && (
          <p className="text-green-600 mb-4">
            Selected: {file.name}
          </p>
        )}

        {/* Upload Button */}
        <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Upload Resume
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
