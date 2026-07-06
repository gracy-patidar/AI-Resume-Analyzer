import { useState } from "react";
import jsPDF from "jspdf";

function Generate() {
  const [data, setData] = useState({
    name: "",
    email: "",
    skills: "",
    education: "",
  });

  const [generated, setGenerated] = useState(false);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleGenerate = () => {
    if (!data.name || !data.email) {
      alert("Please fill required fields!");
      return;
    }
    setGenerated(true);
  };

  // 🔥 PDF DOWNLOAD FUNCTION
  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text(data.name, 10, 10);
    doc.text(data.email, 10, 20);

    doc.text("Skills:", 10, 40);
    doc.text(data.skills, 10, 50);

    doc.text("Education:", 10, 70);
    doc.text(data.education, 10, 80);

    doc.save("resume.pdf");
  };

  return (
    <div className="flex-1 p-10 bg-gray-100 h-screen overflow-auto">
      <h1 className="text-3xl font-bold mb-6">Generate Resume</h1>

      <div className="bg-white p-6 rounded-lg shadow">

        {/* Form */}
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="text"
          name="skills"
          placeholder="Enter Skills (comma separated)"
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="text"
          name="education"
          placeholder="Enter Education"
          onChange={handleChange}
          className="w-full mb-3 p-2 border rounded"
        />

        <button
          onClick={handleGenerate}
          className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Generate Resume
        </button>

        {/* GENERATED RESUME */}
        {generated && (
          <div className="mt-6 p-4 border rounded bg-gray-50">
            <h2 className="text-xl font-bold">{data.name}</h2>
            <p>{data.email}</p>

            <h3 className="mt-4 font-semibold">Skills:</h3>
            <p>{data.skills}</p>

            <h3 className="mt-4 font-semibold">Education:</h3>
            <p>{data.education}</p>

            {/* 🔥 DOWNLOAD BUTTON */}
            <button
              onClick={downloadPDF}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Download PDF
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Generate;
