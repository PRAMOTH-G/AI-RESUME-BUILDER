import Template1 from "./Template1";
import Template2 from "./Template2";

export default function ResumePreview({ data, template }) {
  return (
    <div id="resume">
      {template === "template1" && <Template1 data={data} />}
      {template === "template2" && <Template2 data={data} />}
    </div>
  );
}
