function Sidebar({ setActivePage }) {
  return (
    <div className="w-64 h-screen bg-blue-600 text-white p-5">
      <h1 className="text-2xl font-bold mb-8">Resume AI</h1>

      <ul className="space-y-4">
        <li
          className="cursor-pointer hover:text-gray-200"
          onClick={() => setActivePage("dashboard")}
        >
          Dashboard
        </li>

        <li
          className="cursor-pointer hover:text-gray-200"
          onClick={() => setActivePage("upload")}
        >
          Upload Resume
        </li>

        <li
          className="cursor-pointer hover:text-gray-200"
          onClick={() => setActivePage("results")}
        >
          Results
        </li>

        <li
          className="cursor-pointer hover:text-gray-200"
          onClick={() => setActivePage("generate")}
        >
          Generate Resume
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;