// Updated utils/pdfDownload.js
export const downloadPDFWithFeedback = (filename) => {
  try {
    // Method 1: Direct download using anchor element
    const link = document.createElement("a");
    link.href = `/pdfs/${filename}`;
    link.download = filename;
    link.style.display = "none";

    // Add to DOM, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show success feedback
    console.log(`PDF ${filename} download initiated`);

    // Optional: Show a toast or alert
    setTimeout(() => {
      alert("PDF download started! Check your downloads folder.");
    }, 100);
  } catch (error) {
    console.error("PDF download failed:", error);

    // Fallback: Open in new tab
    try {
      const newWindow = window.open(`/pdfs/${filename}`, "_blank");
      if (!newWindow) {
        alert(
          "Please allow popups to download the PDF, or contact Hiren directly."
        );
      }
    } catch (fallbackError) {
      console.error("Fallback method also failed:", fallbackError);
      alert(
        "PDF download failed. Please contact Hiren directly for the biodata."
      );
    }
  }
};

// Alternative method using fetch (more reliable for larger files)
export const downloadPDFWithFetch = async (filename) => {
  try {
    // Show loading state
    console.log("Downloading PDF...");

    const response = await fetch(`/pdfs/${filename}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const blob = await response.blob();

    // Create blob URL
    const blobUrl = window.URL.createObjectURL(blob);

    // Create download link
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    link.style.display = "none";

    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up blob URL
    window.URL.revokeObjectURL(blobUrl);

    console.log("PDF downloaded successfully");
    alert("PDF downloaded successfully!");
  } catch (error) {
    console.error("Download failed:", error);
    alert("Download failed. Please try again or contact Hiren directly.");
  }
};

// Method for creating a PDF on-the-fly (if you want to generate PDF from data)
export const generateAndDownloadPDF = (personalData) => {
  try {
    // This is a placeholder - you would need a PDF generation library like jsPDF
    // For now, we'll create a simple text file as an example

    const content = `
HIREN PITHVA - MARRIAGE BIODATA

Personal Information:
- Name: ${personalData.name}
- Age: ${personalData.age}
- Location: ${personalData.currentLocation}
- Education: ${personalData.education}
- Business: ${personalData.business}

Contact Information:
- Email: ${personalData.email}
- Phone: ${personalData.contacts.map((c) => c.number).join(", ")}

Family:
- Father: ${personalData.family.father.name} (${
      personalData.family.father.occupation
    })
- Mother: ${personalData.family.mother.name} (${
      personalData.family.mother.occupation
    })
- Sister: ${personalData.family.sister.name} (${
      personalData.family.sister.relation
    })

Professional Summary:
${personalData.summary}

Skills: ${personalData.skills.join(", ")}
Languages: ${personalData.languages.join(", ")}
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Hiren_Pithva_Biodata.txt";
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);

    alert("Biodata downloaded as text file!");
  } catch (error) {
    console.error("Error generating biodata:", error);
    alert("Failed to generate biodata. Please contact Hiren directly.");
  }
};
