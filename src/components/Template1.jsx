import "../styles/templates.css";

export default function Template1({ data }) {
  return (
    <div className="template template-one">
      <h1>{data.name || "Your Name"}</h1>
      <p>{data.summary || "Professional summary will appear here."}</p>
      <h3>Skills</h3>
      <p>{data.skills || "Your skills"}</p>
    </div>
  );
}
