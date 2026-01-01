import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./components/Login";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import DownloadButton from "./components/DownloadButton";

function Builder() {
  const [template, setTemplate] = useState("template1");
  const [resumeData, setResumeData] = useState({
    name: "",
    summary: "",
    skills: "",
  });

  return (
    <div className="container">
      <h1>AI Resume Builder</h1>

      <label>Select Template</label>
      <select onChange={(e) => setTemplate(e.target.value)}>
        <option value="template1">Template 1</option>
        <option value="template2">Template 2</option>
      </select>

      <ResumeForm setResumeData={setResumeData} />
      <ResumePreview data={resumeData} template={template} />
      <DownloadButton />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <Routes>
      <Route path="/" element={<Login setUser={setUser} />} />
      <Route
        path="/builder"
        element={user ? <Builder /> : <Navigate to="/" />}
      />
    </Routes>
  );
}
