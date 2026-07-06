import { useState } from "react";

function Upload({ setFile, setActivePage }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filename: selectedFile.name,
        }),
      });

      const data = await response.json();

      setFile({
        name: selectedFile.name,
        score: data.score,
        feedback: data.feedback,
      });

      setActivePage("results");

    } catch (error) {
      console.error(error);
      alert("Backend not working!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-10 bg-gray-100 h-screen">
      <h1 className="text-3xl font-bold mb-6">Upload Resume</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setSelectedFile(e.target.files[0])}
        />

        {selectedFile && (
          <p className="text-green-600 mt-4">
            Selected: {selectedFile.name}
          </p>
        )}

        <button
          onClick={handleUpload}
          disabled={loading}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded"
        >
          {loading ? "Uploading..." : "Upload Resume"}
        </button>
      </div>
    </div>
  );
}

export default Upload;