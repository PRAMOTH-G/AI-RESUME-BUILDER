import html2pdf from "html2pdf.js";

export default function DownloadButton() {
  const downloadPDF = () => {
    const element = document.getElementById("resume");

    const options = {
      margin: 0.5,
      filename: "AI_Resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(options).from(element).save();
  };

  return (
    <button style={{ marginTop: "20px" }} onClick={downloadPDF}>
      Download Resume (PDF)
    </button>
  );
}
