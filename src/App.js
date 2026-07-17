// import React, { useState, useRef } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import jsPDF from "jspdf";
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");

//   const [mallId, setMallId] = useState("");
//   const [templeId, setTempleId] = useState("");
//   const [railwayId, setRailwayId] = useState("");

//   const [currentId, setCurrentId] = useState(""); // Store selected terminal ID

//   const qrRef = useRef();

//   const mallTemplate =
//     "https://app.tuckit.in:3000/storeRetrieve?terminalID={ID}";
//   const templeTemplate =
//     "https://temple.tuckit.in:3000/storeRetrieve?terminalID=mobile-storage&locId={ID}";
//   const railwayTemplate =
//     "https://indrail.tuckit.in:3000/storeRetrieve?terminalID={ID}";

//   const setFromTemplate = (template, id) => {
//     if (!id) {
//       alert("Please enter Terminal ID");
//       return;
//     }
//     const finalId = id.toUpperCase();
//     const finalUrl = template.replace("{ID}", finalId);
//     setUrl(finalUrl);
//     setCurrentId(finalId); // Store uppercase for file naming
//   };

//   const downloadPNG = () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const fileName = currentId + ".png";
//     const canvas = qrRef.current.querySelector("canvas");
//     const pngUrl = canvas
//       .toDataURL("image/png")
//       .replace("image/png", "image/octet-stream");
//     const link = document.createElement("a");
//     link.href = pngUrl;
//     link.download = fileName;
//     link.click();
//   };

//   const downloadPDF = () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const fileName = currentId + ".pdf";
//     const canvas = qrRef.current.querySelector("canvas");
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF();
//     pdf.addImage(imgData, "PNG", 30, 30, 150, 150);
//     pdf.save(fileName);
//   };

//   return (
//     <div className="app-container">
//       <h1 className="title">QR Code Generator</h1>

//       {/* Main QR code URL input */}
//       <input
//   type="text"
//   placeholder="Enter or paste your URL..."
//   value={url}
//   onChange={(e) => {
//     setUrl(e.target.value);
//     setCurrentId(""); // If manually typing, remove ID-based name
//   }}
//   className="url-input"
//   style={{
//     width: `${Math.max(url.length * 8, 250)}px`, // Auto width based on length
//     transition: "width 0.2s ease" // Smooth animation
//   }}
// />

//       {/* QR Code Panel */}
//       {url && (
//         <div className="qr-wrapper" ref={qrRef}>
//           <div className="qr-panel">
//             <QRCodeCanvas
//               value={url}
//               size={200}
//               bgColor="#ffffff"
//               fgColor="#000000"
//               level="H"
//             />
//           </div>
//         </div>
//       )}

//       {/* Download Buttons */}
//       <div className="button-group">
//         <button onClick={downloadPNG} disabled={!url}>
//           Download PNG
//         </button>
//         <button onClick={downloadPDF} disabled={!url}>
//           Download PDF
//         </button>
//       </div>

//       {/* Mall Input */}
//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Mall Terminal ID"
//           value={mallId}
//           onChange={(e) => setMallId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setTempleId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(mallTemplate, mallId)}>
//           Set Mall URL
//         </button>
//       </div>

//       {/* Temple Input */}
//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Temple Terminal ID"
//           value={templeId}
//           onChange={(e) => setTempleId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(templeTemplate, templeId)}>
//           Set Temple URL
//         </button>
//       </div>

//       {/* Railway Input */}
//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Railway Terminal ID"
//           value={railwayId}
//           onChange={(e) => setRailwayId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setTempleId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(railwayTemplate, railwayId)}>
//           Set Railway URL
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;
// import React, { useState, useRef } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import jsPDF from "jspdf";
// import { FaWhatsapp } from "react-icons/fa"; // WhatsApp icon
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");
//   const [mallId, setMallId] = useState("");
//   const [templeId, setTempleId] = useState("");
//   const [railwayId, setRailwayId] = useState("");
//   const [currentId, setCurrentId] = useState(""); 

//   const qrRef = useRef();

//   const mallTemplate =
//     "https://app.tuckit.in:3000/storeRetrieve?terminalID={ID}";
//   const templeTemplate =
//     "https://temple.tuckit.in:3000/storeRetrieve?terminalID=mobile-storage&locId={ID}";
//   const railwayTemplate =
//     "https://indrail.tuckit.in:3000/storeRetrieve?terminalID={ID}";

//   const setFromTemplate = (template, id) => {
//     if (!id) {
//       alert("Please enter Terminal ID");
//       return;
//     }
//     const finalId = id.toUpperCase();
//     const finalUrl = template.replace("{ID}", finalId);
//     setUrl(finalUrl);
//     setCurrentId(finalId);
//   };

//   const downloadPNG = () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const fileName = currentId + ".png";
//     const canvas = qrRef.current.querySelector("canvas");
//     const pngUrl = canvas
//       .toDataURL("image/png")
//       .replace("image/png", "image/octet-stream");
//     const link = document.createElement("a");
//     link.href = pngUrl;
//     link.download = fileName;
//     link.click();
//   };

//   const downloadPDF = () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const fileName = currentId + ".pdf";
//     const canvas = qrRef.current.querySelector("canvas");
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF();
//     pdf.addImage(imgData, "PNG", 30, 30, 150, 150);
//     pdf.save(fileName);
//   };

//   // const sharePDFToWhatsApp = () => {
//   //   if (!currentId) {
//   //     alert("No Terminal ID found for sharing.");
//   //     return;
//   //   }
//   //   const canvas = qrRef.current.querySelector("canvas");
//   //   const imgData = canvas.toDataURL("image/png");
//   //   const pdf = new jsPDF();
//   //   pdf.addImage(imgData, "PNG", 30, 30, 150, 150);

//   //   pdf.output("blob").then((blob) => {
//   //     const file = new File([blob], `${currentId}.pdf`, { type: "application/pdf" });

//   //     if (navigator.canShare && navigator.canShare({ files: [file] })) {
//   //       navigator.share({
//   //         files: [file],
//   //         title: `${currentId} QR Code`,
//   //         text: "Here is your QR Code PDF",
//   //       }).catch((err) => console.log("Share cancelled", err));
//   //     } else {
//   //       // Fallback to WhatsApp Web share link (only shares text, not the actual file)
//   //       const whatsappUrl = `https://wa.me/?text=QR%20Code%20PDF%20for%20${currentId}%20is%20ready.`;
//   //       window.open(whatsappUrl, "_blank");
//   //     }
//   //   });
//   // };
// // const sharePDFToWhatsApp = () => {
// //   const qrCanvas = document.querySelector("canvas");
// //   if (!qrCanvas) {
// //     alert("QR code not found");
// //     return;
// //   }

// //   const qrImage = qrCanvas.toDataURL("image/png");
// //   const { jsPDF } = require("jspdf");
// //   const pdf = new jsPDF();
// //   pdf.addImage(qrImage, "PNG", 10, 10, 180, 180);

// //   // Create Blob from PDF
// //   const pdfBlob = pdf.output("blob");
// //   const file = new File([pdfBlob], "qrcode.pdf", { type: "application/pdf" });

// //   if (navigator.share) {
// //     navigator
// //       .share({
// //         title: "QR Code PDF",
// //         files: [file],
// //       })
// //       .catch((err) => console.log("Share failed:", err));
// //   } else {
// //     // Fallback for desktop
// //     const url = URL.createObjectURL(pdfBlob);
// //     window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, "_blank");
// //   }
// // };
// const sharePDFToWhatsApp = (terminalID) => {
//   const pdf = new jsPDF();

//   // Add your QR code or any content
//   pdf.text("This is QR code for terminal " + terminalID, 10, 10);

//   // Create a Blob with dynamic file name
//   const pdfBlob = pdf.output("blob");

//   const fileName = `${terminalID}.pdf`; // dynamic filename

//   const file = new File([pdfBlob], fileName, { type: "application/pdf" });

//   if (navigator.share) {
//     navigator
//       .share({
//         title: fileName,
//         files: [file],
//       })
//       .then(() => console.log("Shared successfully"))
//       .catch((error) => console.error("Error sharing", error));
//   } else {
//     alert("Sharing not supported on this device");
//   }
// };
//   return (
//     <div className="app-container">
//       <h1 className="title">QR Code Generator</h1>

//       <input
//         type="text"
//         placeholder="Enter or paste your URL..."
//         value={url}
//         onChange={(e) => {
//           setUrl(e.target.value);
//           setCurrentId("");
//         }}
//         className="url-input"
//         style={{
//           width: `${Math.max(url.length * 8, 250)}px`,
//           transition: "width 0.2s ease"
//         }}
//       />

//       {url && (
//         <div className="qr-wrapper" ref={qrRef}>
//           <div className="qr-panel">
//             <QRCodeCanvas
//               value={url}
//               size={200}
//               bgColor="#ffffff"
//               fgColor="#000000"
//               level="H"
//             />
//           </div>
//         </div>
//       )}

//       <div className="button-group">
//         <button onClick={downloadPNG} disabled={!url}>Download PNG</button>
//         <button onClick={downloadPDF} disabled={!url}>Download PDF</button>
//         <button onClick={sharePDFToWhatsApp} disabled={!url} style={{ background: "#25D366", color: "#fff" }}>
//           <FaWhatsapp style={{ marginRight: "8px" }} /> Share PDF to WhatsApp
//         </button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Mall Terminal ID"
//           value={mallId}
//           onChange={(e) => setMallId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setTempleId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(mallTemplate, mallId)}>
//           Set Mall URL
//         </button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Temple Terminal ID"
//           value={templeId}
//           onChange={(e) => setTempleId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(templeTemplate, templeId)}>
//           Set Temple URL
//         </button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Railway Terminal ID"
//           value={railwayId}
//           onChange={(e) => setRailwayId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setTempleId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(railwayTemplate, railwayId)}>
//           Set Railway URL
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;
// import React, { useState, useRef } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import jsPDF from "jspdf";
// import { FaWhatsapp } from "react-icons/fa"; // WhatsApp icon
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");
//   const [mallId, setMallId] = useState("");
//   const [templeId, setTempleId] = useState("");
//   const [railwayId, setRailwayId] = useState("");
//   const [currentId, setCurrentId] = useState(""); 

//   const qrRef = useRef();

//   const mallTemplate =
//     "https://app.tuckit.in:3000/storeRetrieve?terminalID={ID}";
//   const templeTemplate =
//     "https://temple.tuckit.in:3000/storeRetrieve?terminalID=mobile-storage&locId={ID}";
//   const railwayTemplate =
//     "https://indrail.tuckit.in:3000/storeRetrieve?terminalID={ID}";

//   const setFromTemplate = (template, id) => {
//     if (!id) {
//       alert("Please enter Terminal ID");
//       return;
//     }
//     const finalId = id.toUpperCase();
//     const finalUrl = template.replace("{ID}", finalId);
//     setUrl(finalUrl);
//     setCurrentId(finalId);
//   };

//   const downloadPNG = () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const fileName = currentId + ".png";
//     const canvas = qrRef.current.querySelector("canvas");
//     const pngUrl = canvas
//       .toDataURL("image/png")
//       .replace("image/png", "image/octet-stream");
//     const link = document.createElement("a");
//     link.href = pngUrl;
//     link.download = fileName;
//     link.click();
//   };

//   const downloadPDF = () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const fileName = currentId + ".pdf";
//     const canvas = qrRef.current.querySelector("canvas");
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF();
//     pdf.addImage(imgData, "PNG", 30, 30, 150, 150);
//     pdf.save(fileName);
//   };

  
// const sharePDFToWhatsApp = (terminalID) => {
//   const pdf = new jsPDF();

//   // Add your QR code or any content
//   pdf.text("This is QR code for terminal " + terminalID, 10, 10);

//   // Create a Blob with dynamic file name
//   const pdfBlob = pdf.output("blob");

//   const fileName = `${terminalID}.pdf`; // dynamic filename

//   const file = new File([pdfBlob], fileName, { type: "application/pdf" });

//   if (navigator.share) {
//     navigator
//       .share({
//         title: fileName,
//         files: [file],
//       })
//       .then(() => console.log("Shared successfully"))
//       .catch((error) => console.error("Error sharing", error));
//   } else {
//     alert("Sharing not supported on this device");
//   }
// };
//   return (
//     <div className="app-container">
//       <h1 className="title">QR Code Generator</h1>

//       <input
//         type="text"
//         placeholder="Enter or paste your URL..."
//         value={url}
//         onChange={(e) => {
//           setUrl(e.target.value);
//           setCurrentId("");
//         }}
//         className="url-input"
//         style={{
//           width: `${Math.max(url.length * 8, 250)}px`,
//           transition: "width 0.2s ease"
//         }}
//       />

//       {url && (
//         <div className="qr-wrapper" ref={qrRef}>
//           <div className="qr-panel">
//             <QRCodeCanvas
//               value={url}
//               size={200}
//               bgColor="#ffffff"
//               fgColor="#000000"
//               level="H"
//             />
//           </div>
//         </div>
//       )}

//       <div className="button-group">
//         <button onClick={downloadPNG} disabled={!url}>Download PNG</button>
//         <button onClick={downloadPDF} disabled={!url}>Download PDF</button>
//         <button onClick={sharePDFToWhatsApp} disabled={!url} style={{ background: "#25D366", color: "#fff" }}>
//           <FaWhatsapp style={{ marginRight: "8px" }} /> Share PDF to WhatsApp
//         </button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Mall Terminal ID"
//           value={mallId}
//           onChange={(e) => setMallId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setTempleId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(mallTemplate, mallId)}>
//           Set Mall URL
//         </button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Temple Terminal ID"
//           value={templeId}
//           onChange={(e) => setTempleId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(templeTemplate, templeId)}>
//           Set Temple URL
//         </button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Railway Terminal ID"
//           value={railwayId}
//           onChange={(e) => setRailwayId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setTempleId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(railwayTemplate, railwayId)}>
//           Set Railway URL
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;
// import React, { useState, useRef } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import jsPDF from "jspdf";
// import { FaWhatsapp } from "react-icons/fa";
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");
//   const [mallId, setMallId] = useState("");
//   const [templeId, setTempleId] = useState("");
//   const [railwayId, setRailwayId] = useState("");
//   const [currentId, setCurrentId] = useState(""); // Terminal ID used for filename

//   const qrRef = useRef();

//   const mallTemplate =
//     "https://app.tuckit.in:3000/storeRetrieve?terminalID={ID}";
//   const templeTemplate =
//     "https://temple.tuckit.in:3000/storeRetrieve?terminalID=mobile-storage&locId={ID}";
//   const railwayTemplate =
//     "https://indrail.tuckit.in:3000/storeRetrieve?terminalID={ID}";

//   const setFromTemplate = (template, id) => {
//     if (!id) {
//       alert("Please enter Terminal ID");
//       return;
//     }
//     const finalId = id.toUpperCase();
//     const finalUrl = template.replace("{ID}", finalId);
//     setUrl(finalUrl);
//     setCurrentId(finalId);
//   };

//   const downloadPNG = () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const fileName = currentId + ".png";
//     const canvas = qrRef.current?.querySelector("canvas");
//     if (!canvas) {
//       alert("QR code not generated yet.");
//       return;
//     }
//     const pngUrl = canvas
//       .toDataURL("image/png")
//       .replace("image/png", "image/octet-stream");
//     const link = document.createElement("a");
//     link.href = pngUrl;
//     link.download = fileName;
//     link.click();
//   };

//   const downloadPDF = () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const canvas = qrRef.current?.querySelector("canvas");
//     if (!canvas) {
//       alert("QR code not generated yet.");
//       return;
//     }
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF();
//     pdf.addImage(imgData, "PNG", 30, 30, 150, 150);
//     pdf.save(currentId + ".pdf");
//   };

//   const sharePDFToWhatsApp = async () => {
//     if (!currentId) {
//       alert("No Terminal ID found for sharing.");
//       return;
//     }
//     const canvas = qrRef.current?.querySelector("canvas");
//     if (!canvas) {
//       alert("QR code not generated yet.");
//       return;
//     }

//     const imgData = canvas.toDataURL("image/png");

//     // Create PDF and add the QR code image
//     const pdf = new jsPDF();
//     pdf.addImage(imgData, "PNG", 30, 30, 150, 150);

//     try {
//       const pdfBlob = pdf.output("blob");
//       const fileName = `${currentId}.pdf`;
//       const file = new File([pdfBlob], fileName, { type: "application/pdf" });

//       // Check if sharing files is supported
//       if (
//         navigator.canShare &&
//         navigator.canShare({ files: [file] }) &&
//         navigator.share
//       ) {
//         await navigator.share({
//           title: fileName,
//           text: `QR code for terminal ${currentId}`,
//           files: [file],
//         });
//         console.log("Shared successfully");
//       } else {
//         alert(
//           "Sharing files is not supported on this device or browser. Please download the file manually."
//         );
//       }
//     } catch (error) {
//       console.error("Error sharing", error);
//       alert("Error occurred during sharing.");
//     }
//   };

//   return (
//     <div className="app-container">
//       <h1 className="title">QR Code Generator</h1>

//       <input
//         type="text"
//         placeholder="Enter or paste your URL..."
//         value={url}
//         onChange={(e) => {
//           setUrl(e.target.value);
//           setCurrentId(""); // Reset terminal ID when manual input changes
//         }}
//         className="url-input"
//         style={{
//           width: `${Math.max(url.length * 8, 250)}px`,
//           transition: "width 0.2s ease",
//         }}
//       />

//       {url && (
//         <div className="qr-wrapper" ref={qrRef}>
//           <div className="qr-panel">
//             <QRCodeCanvas
//               value={url}
//               size={200}
//               bgColor="#ffffff"
//               fgColor="#000000"
//               level="H"
//             />
//           </div>
//         </div>
//       )}

//       <div className="button-group">
//         <button onClick={downloadPNG} disabled={!url}>
//           Download PNG
//         </button>
//         <button onClick={downloadPDF} disabled={!url}>
//           Download PDF
//         </button>
//         <button
//           onClick={sharePDFToWhatsApp}
//           disabled={!url}
//           style={{ background: "#25D366", color: "#fff" }}
//         >
//           <FaWhatsapp style={{ marginRight: "8px" }} /> Share PDF to WhatsApp
//         </button>
//       </div>

//       {/* Mall Input */}
//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Mall Terminal ID"
//           value={mallId}
//           onChange={(e) => setMallId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setTempleId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(mallTemplate, mallId)}>
//           Set Mall URL
//         </button>
//       </div>

//       {/* Temple Input */}
//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Temple Terminal ID"
//           value={templeId}
//           onChange={(e) => setTempleId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(templeTemplate, templeId)}>
//           Set Temple URL
//         </button>
//       </div>

//       {/* Railway Input */}
//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Railway Terminal ID"
//           value={railwayId}
//           onChange={(e) => setRailwayId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setTempleId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(railwayTemplate, railwayId)}>
//           Set Railway URL
//         </button>
//       </div>
//     </div>
//   );
// }

// export default App;
import React, { useState, useRef, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import jsPDF from "jspdf";
import { FaWhatsapp } from "react-icons/fa";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [mallId, setMallId] = useState("");
  const [templeId, setTempleId] = useState("");
  const [railwayId, setRailwayId] = useState("");
  const [currentId, setCurrentId] = useState("");
  const [qrSize, setQrSize] = useState(280);

  const qrRef = useRef();

  const mallTemplate = "https://app.tuckit.in:3000/storeRetrieve?terminalID={ID}";
  const templeTemplate =
    "https://temple.tuckit.in:3000/storeRetrieve?terminalID=mobile-storage&locId={ID}";
  const railwayTemplate =
    "https://indrail.tuckit.in:3000/storeRetrieve?terminalID={ID}";

  // Responsive QR size
  useEffect(() => {
    function updateSize() {
      const width = window.innerWidth;
      if (width < 400) setQrSize(180);
      else if (width < 600) setQrSize(220);
      else setQrSize(280);
    }
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const setFromTemplate = (template, id) => {
    if (!id) {
      alert("Please enter Terminal ID");
      return;
    }
    const finalId = id.toUpperCase();
    const finalUrl = template.replace("{ID}", finalId);
    setUrl(finalUrl);
    setCurrentId(finalId);
    setMallId("");
    setTempleId("");
    setRailwayId("");
  };

  // Generate QR + logo canvas
  const generateCanvasWithLogo = () => {
    const qrCanvas = qrRef.current.querySelector("canvas");
    const logo = new Image();
    logo.src = "/logo_yellow.png";

    const offCanvas = document.createElement("canvas");
    const size = qrSize;
    offCanvas.width = size;
    offCanvas.height = size;
    const ctx = offCanvas.getContext("2d");

    return new Promise((resolve) => {
      logo.onload = () => {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);

        ctx.drawImage(qrCanvas, 18, 18, size - 36, size - 36);

        const logoSize = size * 0.2;
        const x = (size - logoSize) / 2;
        const y = (size - logoSize) / 2;
        ctx.drawImage(logo, x, y, logoSize, logoSize);

        resolve(offCanvas);
      };
      if (logo.complete) {
        logo.onload();
      }
    });
  };

  const downloadPNG = async () => {
    if (!currentId) {
      alert("No Terminal ID found for naming the file.");
      return;
    }
    const canvas = await generateCanvasWithLogo();
    const pngUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `${currentId}.png`;
    link.click();
  };

  const downloadPDF = async () => {
    if (!currentId) {
      alert("No Terminal ID found for naming the file.");
      return;
    }
    const canvas = await generateCanvasWithLogo();
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      unit: "pt",
      format: [canvas.width, canvas.height],
    });
    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save(`${currentId}.pdf`);
  };

  // NEW: share button always enabled but shows alert if unsupported
const sharePDFToWhatsApp = async () => {
  if (!currentId) {
    alert("No Terminal ID found for sharing.");
    return;
  }

  // Check if sharing files is supported
  if (navigator.canShare && navigator.canShare({ files: [new File([], "test.pdf")] })) {
    try {
      const canvas = await generateCanvasWithLogo();
      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF({
        unit: "pt",
        format: [canvas.width, canvas.height],
      });
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);

      const pdfBlob = pdf.output("blob");
      const file = new File([pdfBlob], `${currentId}.pdf`, { type: "application/pdf" });

      await navigator.share({
        title: `${currentId}.pdf`,
        text: `QR Code for Terminal ID: ${currentId}`,
        files: [file],
      });

      console.log("Shared successfully");
    } catch (error) {
      console.error("Error sharing", error);
      alert("Error sharing the QR code PDF.");
    }
  } else {
    alert("Sharing PDF files is not supported on this device/browser.");
  }
};

  return (
    <div className="app-container">
      <h1 className="title">QR Code Generator</h1>

      <input
        type="text"
        placeholder="Enter or paste your URL..."
        value={url}
        onChange={(e) => {
          setUrl(e.target.value);
          setCurrentId("");
        }}
        className="url-input"
        style={{
          width: `${Math.max(url.length * 8, 250)}px`,
          transition: "width 0.2s ease",
        }}
      />

      {url && (
        <div
          className="qr-wrapper"
          style={{
            width: qrSize,
            height: qrSize,
            marginBottom: 24,
          }}
          ref={qrRef}
        >
          <div className="qr-panel">
            <QRCodeCanvas
              value={url}
              size={qrSize - 36}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
            />
            <img
              src="/logo_yellow.png"
              alt="logo"
              className="qr-logo"
              style={{
                width: qrSize * 0.2,
                height: qrSize * 0.2,
              }}
              draggable={false}
            />
          </div>
        </div>
      )}

      <div className="button-group">
        <button onClick={downloadPNG} disabled={!url}>
          Download PNG
        </button>
        <button onClick={downloadPDF} disabled={!url}>
          Download PDF
        </button>
        <button
          onClick={sharePDFToWhatsApp}
          // no disabled attribute here!
          style={{
            background: url ? "#25D366" : "#ccc",
            color: url ? "#fff" : "#666",
            cursor: url ? "pointer" : "not-allowed",
            transition: "background 0.3s ease",
          }}
          title={url ? "Share PDF to WhatsApp (mobile only)" : "Enter URL to enable"}
        >
          <FaWhatsapp style={{ marginRight: "8px" }} />
          Share PDF to WhatsApp
        </button>
      </div>

      <div className="preset-group">
        <input
          type="text"
          placeholder="Mall Terminal ID"
          value={mallId}
          onChange={(e) => setMallId(e.target.value.toUpperCase())}
          onFocus={() => {
            setTempleId("");
            setRailwayId("");
          }}
        />
        <button onClick={() => setFromTemplate(mallTemplate, mallId)}>Set Mall URL</button>
      </div>

      <div className="preset-group">
        <input
          type="text"
          placeholder="Temple Terminal ID"
          value={templeId}
          onChange={(e) => setTempleId(e.target.value.toUpperCase())}
          onFocus={() => {
            setMallId("");
            setRailwayId("");
          }}
        />
        <button onClick={() => setFromTemplate(templeTemplate, templeId)}>Set Temple URL</button>
      </div>

      <div className="preset-group">
        <input
          type="text"
          placeholder="Railway Terminal ID"
          value={railwayId}
          onChange={(e) => setRailwayId(e.target.value.toUpperCase())}
          onFocus={() => {
            setMallId("");
            setTempleId("");
          }}
        />
        <button onClick={() => setFromTemplate(railwayTemplate, railwayId)}>Set Railway URL</button>
      </div>
    </div>
  );
}

export default App;

// import React, { useState, useRef, useEffect } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import jsPDF from "jspdf";
// import { FaWhatsapp } from "react-icons/fa";
// import "./App.css";

// function App() {
//   const [url, setUrl] = useState("");
//   const [mallId, setMallId] = useState("");
//   const [templeId, setTempleId] = useState("");
//   const [railwayId, setRailwayId] = useState("");
//   const [currentId, setCurrentId] = useState("");
//   const [qrSize, setQrSize] = useState(200);

//   const qrRef = useRef();
//   // const canvasRef = useRef();

//   const mallTemplate = "https://app.tuckit.in:3000/storeRetrieve?terminalID={ID}";
//   const templeTemplate = "https://temple.tuckit.in:3000/storeRetrieve?terminalID=mobile-storage&locId={ID}";
//   const railwayTemplate = "https://indrail.tuckit.in:3000/storeRetrieve?terminalID={ID}";

//   // Adjust QR size based on window width for responsiveness
//   useEffect(() => {
//     function updateSize() {
//       const width = window.innerWidth;
//       if (width < 400) setQrSize(180);
//       else if (width < 600) setQrSize(220);
//       else setQrSize(280);
//     }
//     updateSize();
//     window.addEventListener("resize", updateSize);
//     return () => window.removeEventListener("resize", updateSize);
//   }, []);

//   const setFromTemplate = (template, id) => {
//     if (!id) {
//       alert("Please enter Terminal ID");
//       return;
//     }
//     const finalId = id.toUpperCase();
//     const finalUrl = template.replace("{ID}", finalId);
//     setUrl(finalUrl);
//     setCurrentId(finalId);
//     setMallId("");
//     setTempleId("");
//     setRailwayId("");
//   };

//   // Draw QR + logo on an offscreen canvas to generate image/pdf
//   const generateCanvasWithLogo = () => {
//     const qrCanvas = qrRef.current.querySelector("canvas");
//     const logo = new Image();
//     logo.src = "/logo_yellow.png"; // put your logo file inside /public folder with this name or change path accordingly

//     const offCanvas = document.createElement("canvas");
//     const size = qrSize;
//     offCanvas.width = size;
//     offCanvas.height = size;
//     const ctx = offCanvas.getContext("2d");

//     return new Promise((resolve) => {
//       logo.onload = () => {
//         ctx.fillStyle = "#ffffff";
//         ctx.fillRect(0, 0, size, size);
//         ctx.drawImage(qrCanvas, 0, 0, size, size);

//         // Draw logo in center, size about 20% of QR code
//         const logoSize = size * 0.2;
//         const x = (size - logoSize) / 2;
//         const y = (size - logoSize) / 2;
//         ctx.drawImage(logo, x, y, logoSize, logoSize);

//         resolve(offCanvas);
//       };
//       // In case logo is cached and loads instantly
//       if (logo.complete) {
//         logo.onload();
//       }
//     });
//   };

//   const downloadPNG = async () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const canvas = await generateCanvasWithLogo();
//     const pngUrl = canvas.toDataURL("image/png");
//     const link = document.createElement("a");
//     link.href = pngUrl;
//     link.download = `${currentId}.png`;
//     link.click();
//   };

//   const downloadPDF = async () => {
//     if (!currentId) {
//       alert("No Terminal ID found for naming the file.");
//       return;
//     }
//     const canvas = await generateCanvasWithLogo();
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF({
//       unit: "pt",
//       format: [canvas.width, canvas.height],
//     });
//     pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
//     pdf.save(`${currentId}.pdf`);
//   };

//   const sharePDFToWhatsApp = async () => {
//     if (!currentId) {
//       alert("No Terminal ID found for sharing.");
//       return;
//     }
//     if (!navigator.canShare || !navigator.canShare({ files: [] })) {
//       alert("Sharing not supported on this device/browser");
//       return;
//     }
//     try {
//       const canvas = await generateCanvasWithLogo();
//       const imgData = canvas.toDataURL("image/png");
//       const pdf = new jsPDF({
//         unit: "pt",
//         format: [canvas.width, canvas.height],
//       });
//       pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);

//       const pdfBlob = pdf.output("blob");
//       const file = new File([pdfBlob], `${currentId}.pdf`, { type: "application/pdf" });

//       await navigator.share({
//         title: `${currentId}.pdf`,
//         files: [file],
//         text: `QR Code for Terminal ID: ${currentId}`,
//       });
//       console.log("Shared successfully");
//     } catch (error) {
//       console.error("Error sharing", error);
//       alert("Error sharing the QR code PDF.");
//     }
//   };

//   return (
//     <div className="app-container">
//       <h1 className="title">QR Code Generator</h1>

//       <input
//         type="text"
//         placeholder="Enter or paste your URL..."
//         value={url}
//         onChange={(e) => {
//           setUrl(e.target.value);
//           setCurrentId("");
//           setMallId("");
//           setTempleId("");
//           setRailwayId("");
//         }}
//         className="url-input"
//         style={{
//           width: `${Math.max(url.length * 8, 250)}px`,
//           transition: "width 0.2s ease",
//         }}
//       />

//      {url && (
//   <div
//     className="qr-wrapper"
//     style={{
//       width: qrSize,
//       height: qrSize,
//       marginBottom: 24,   // Add margin below QR code for buttons spacing
//     }}
//     ref={qrRef}
//   >
//     <div
//       className="qr-panel"
//       style={{
//         position: "relative",  // needed for absolute positioning of logo
//         padding: 18,           // keep your padding
//         borderRadius: 16,
//         boxShadow: "0 6px 25px rgba(0, 0, 0, 0.2)",
//         width: "100%",
//         height: "100%",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "#fff",
//       }}
//     >
//       <QRCodeCanvas
//         value={url}
//         size={qrSize - 36} // subtract padding * 2 from qrSize for QR code size
//         bgColor="#ffffff"
//         fgColor="#000000"
//         level="H"
//         style={{ display: "block" }}
//       />

//       <img
//         src="/logo_yellow.png"
//         alt="logo"
//         style={{
//           position: "absolute",
//           top: "50%",
//           left: "50%",
//           width: qrSize * 0.2,
//           height: qrSize * 0.2,
//           transform: "translate(-50%, -50%)",
//           borderRadius: 8,
//           pointerEvents: "none",
//           userSelect: "none",
//         }}
//         draggable={false}
//       />
//     </div>
//   </div>
// )}


//       <div className="button-group">
//         <button onClick={downloadPNG} disabled={!url}>
//           Download PNG
//         </button>
//         <button onClick={downloadPDF} disabled={!url}>
//           Download PDF
//         </button>
//         <button
//           onClick={sharePDFToWhatsApp}
//           disabled={!url}
//           style={{ background: "#25D366", color: "#fff" }}
//           title="Share PDF to WhatsApp (mobile only)"
//         >
//           <FaWhatsapp style={{ marginRight: "8px" }} />
//           Share PDF to WhatsApp
//         </button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Mall Terminal ID"
//           value={mallId}
//           onChange={(e) => setMallId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setTempleId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(mallTemplate, mallId)}>Set Mall URL</button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Temple Terminal ID"
//           value={templeId}
//           onChange={(e) => setTempleId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setRailwayId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(templeTemplate, templeId)}>Set Temple URL</button>
//       </div>

//       <div className="preset-group">
//         <input
//           type="text"
//           placeholder="Railway Terminal ID"
//           value={railwayId}
//           onChange={(e) => setRailwayId(e.target.value.toUpperCase())}
//           onFocus={() => {
//             setMallId("");
//             setTempleId("");
//           }}
//         />
//         <button onClick={() => setFromTemplate(railwayTemplate, railwayId)}>Set Railway URL</button>
//       </div>
//     </div>
//   );
// }

// export default App;
