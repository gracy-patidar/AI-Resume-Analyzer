import { useEffect, useState } from "react";

function Results({ file }) {
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (file) {
      setLoading(true);

      setTimeout(() => {
        setScore(file.score || 0);
        setLoading(false);
      }, 1500);
    }
  }, [file]);

  const getColor = () => {
    if (score > 75) return "border-green-500";
    if (score > 50) return "border-yellow-500";
    return "border-red-500";
  };

  return (
    <div className="flex-1 p-10 bg-gray-100 h-screen overflow-auto">
      <h1 className="text-3xl font-bold mb-6">Results</h1>

      <div className="bg-white p-6 rounded-lg shadow text-center">

        {!file ? (
          <p className="text-red-500">
            No file uploaded. Please upload resume first.
          </p>
        ) : loading ? (
          <div>
            <p className="text-blue-600 text-lg font-semibold mb-4">
              Analyzing your resume...
            </p>

            <div className="w-full bg-gray-200 rounded-full h-4">
              <div className="bg-blue-600 h-4 rounded-full animate-pulse w-2/3"></div>
            </div>
          </div>
        ) : (
          <>
            <p className="text-green-600 mb-4">
              Analyzed: {file.name}
            </p>

            <h2 className="text-2xl font-semibold mb-4">
              Your Resume Score
            </h2>

            {/* Circular Score */}
            <div className="flex justify-center mb-6">
              <div className="relative w-32 h-32">

                <div className="absolute inset-0 rounded-full border-8 border-gray-200"></div>

                <div
                  className={`absolute inset-0 rounded-full border-8 ${getColor()}`}
                  style={{
                    clipPath: "inset(0 0 50% 0)",
                    transform: `rotate(${(score / 100) * 360}deg)`,
                    transition: "transform 1s ease-in-out",
                  }}
                ></div>

                <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">
                  {score}%
                </div>

              </div>
            </div>

            {/* Feedback Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

              <div className="bg-gray-50 p-4 rounded shadow">
                <h3 className="font-semibold text-lg mb-2">Skills</h3>
                <p className="text-sm text-gray-600">
                  Add more relevant technical skills like React, Node.js, and DSA.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded shadow">
                <h3 className="font-semibold text-lg mb-2">Experience</h3>
                <p className="text-sm text-gray-600">
                  Use strong action verbs and quantify your achievements.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded shadow">
                <h3 className="font-semibold text-lg mb-2">Projects</h3>
                <p className="text-sm text-gray-600">
                  Add more real-world projects with clear descriptions.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded shadow">
                <h3 className="font-semibold text-lg mb-2">ATS Compatibility</h3>
                <p className="text-sm text-gray-600">
                  Improve keyword matching for better ATS ranking.
                </p>
              </div>

            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Results;