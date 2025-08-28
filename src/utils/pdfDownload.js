// PDF download utility functions

// Download PDF file
export const downloadPDF = (fileName = "Hiren_Pithva.pdf") => {
  // Create a link element
  const link = document.createElement("a");

  // Set the download URL (PDF should be in public folder)
  link.href = `/pdfs/${fileName}`;

  // Set download attribute with filename
  link.download = fileName;

  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Alternative method: Open PDF in new tab
export const openPDFInNewTab = (fileName = "Hiren_Pithva.pdf") => {
  const pdfUrl = `/pdfs/${fileName}`;
  window.open(pdfUrl, "_blank");
};

// Check if PDF exists
export const checkPDFExists = async (fileName = "Hiren_Pithva.pdf") => {
  try {
    const response = await fetch(`/pdfs/${fileName}`, { method: "HEAD" });
    return response.ok;
  } catch (error) {
    console.error("PDF not found:", error);
    return false;
  }
};

// Generate PDF filename with current date
export const generatePDFFileName = (baseName = "Hiren_Pithva_Biodata") => {
  const today = new Date();
  const dateStr = today.toISOString().split("T")[0]; // YYYY-MM-DD format
  return `${baseName}_${dateStr}.pdf`;
};

// Download with success/error handling
export const downloadPDFWithFeedback = async (
  fileName = "Hiren_Pithva_.pdf"
) => {
  try {
    // Check if file exists first
    const exists = await checkPDFExists(fileName);

    if (!exists) {
      alert("PDF file not found. Please contact Hiren for the latest biodata.");
      return false;
    }

    // Download the file
    downloadPDF(fileName);

    // Show success message
    setTimeout(() => {
      alert("✅ Biodata downloaded successfully!");
    }, 500);

    return true;
  } catch (error) {
    console.error("Download failed:", error);
    alert("❌ Download failed. Please try again or contact directly.");
    return false;
  }
};
