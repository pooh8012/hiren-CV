// In utils/pdfDownload.js
export const downloadPDFWithFeedback = (filename) => {
  // Simple approach - just open in new tab
  const url = `/pdfs/${filename}`;
  const newWindow = window.open(url, "_blank");

  if (newWindow) {
    console.log("PDF opened in new tab");
  } else {
    alert(
      "Please allow popups to download the PDF, or contact Hiren directly."
    );
  }
};
