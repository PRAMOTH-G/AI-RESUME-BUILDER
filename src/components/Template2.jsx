import "../styles/templates.css";

export default function Template2({ data }) {
  return (
    <div className="template template-two">
      <h1>{data.name || "Your Name"}</h1>
      <h3>Summary</h3>
      <p>{data.summary || "Your professional summary"}</p>

      <h3>Skills</h3>
      <ul>
        {(data.skills || "")
          .split(",")
          .map((skill, index) => (
            <li key={index}>{skill.trim()}</li>
          ))}
      </ul>
    </div>
  );
}
