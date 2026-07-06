import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Upload from "./components/Upload";
import Results from "./components/Results";
import Generate from "./components/Generate";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  const [activePage, setActivePage] = useState("login");
  const [file, setFile] = useState(null);

  const renderPage = () => {
    if (activePage === "login")
      return <Login setActivePage={setActivePage} />;

    if (activePage === "signup")
      return <Signup setActivePage={setActivePage} />;

    if (activePage === "dashboard")
      return <Dashboard />;

    if (activePage === "upload")
      return (
        <Upload
          setFile={setFile}
          setActivePage={setActivePage}
        />
      );

    if (activePage === "results")
      return <Results file={file} />;

    if (activePage === "generate")
      return <Generate />;
  };

  return (
    <div className="flex">
      {/* ✅ Hide sidebar on login/signup */}
      {activePage !== "login" && activePage !== "signup" && (
        <Sidebar setActivePage={setActivePage} />
      )}

      {/* ✅ Page content */}
      {renderPage()}
    </div>
  );
}

export default App;