import "../styles/form.css";
import { generateResume } from "../gemini";

export default function ResumeForm({ setResumeData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setResumeData((prev) => ({ ...prev, [name]: value }));
  };

  const generateWithAI = async () => {
    try {
      const prompt = `
Create a professional resume summary for a Software Developer.
Skills: React, JavaScript, SQL.
Keep it short and impressive.
      `;

      const summary = await generateResume(prompt);

      setResumeData((prev) => ({ ...prev, summary }));
    } catch (err) {
      console.error(err);
      alert("AI generation failed");
    }
  };

  return (
    <div className="form-card">
      <h2>Resume Details</h2>

      <label>Full Name</label>
      <input name="name" onChange={handleChange} />

      <label>Skills</label>
      <input name="skills" onChange={handleChange} />

      <label>Professional Summary</label>
      <textarea name="summary" rows="4" onChange={handleChange} />

      <button onClick={generateWithAI} style={{ marginTop: "10px" }}>
        Generate with AI
      </button>
    </div>
  );
}
