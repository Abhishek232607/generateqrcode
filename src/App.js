import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import jsPDF from "jspdf";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");

  const [mallId, setMallId] = useState("");
  const [templeId, setTempleId] = useState("");
  const [railwayId, setRailwayId] = useState("");

  const [currentId, setCurrentId] = useState(""); // Store selected terminal ID

  const qrRef = useRef();

  const mallTemplate =
    "https://app.tuckit.in:3000/storeRetrieve?terminalID={ID}";
  const templeTemplate =
    "https://temple.tuckit.in:3000/storeRetrieve?terminalID=mobile-storage&locId={ID}";
  const railwayTemplate =
    "https://indrail.tuckit.in:3000/storeRetrieve?terminalID={ID}";

  const setFromTemplate = (template, id) => {
    if (!id) {
      alert("Please enter Terminal ID");
      return;
    }
    const finalId = id.toUpperCase();
    const finalUrl = template.replace("{ID}", finalId);
    setUrl(finalUrl);
    setCurrentId(finalId); // Store uppercase for file naming
  };

  const downloadPNG = () => {
    if (!currentId) {
      alert("No Terminal ID found for naming the file.");
      return;
    }
    const fileName = currentId + ".png";
    const canvas = qrRef.current.querySelector("canvas");
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = fileName;
    link.click();
  };

  const downloadPDF = () => {
    if (!currentId) {
      alert("No Terminal ID found for naming the file.");
      return;
    }
    const fileName = currentId + ".pdf";
    const canvas = qrRef.current.querySelector("canvas");
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 30, 30, 150, 150);
    pdf.save(fileName);
  };

  return (
    <div className="app-container">
      <h1 className="title">QR Code Generator</h1>

      {/* Main QR code URL input */}
      <input
  type="text"
  placeholder="Enter or paste your URL..."
  value={url}
  onChange={(e) => {
    setUrl(e.target.value);
    setCurrentId(""); // If manually typing, remove ID-based name
  }}
  className="url-input"
  style={{
    width: `${Math.max(url.length * 8, 250)}px`, // Auto width based on length
    transition: "width 0.2s ease" // Smooth animation
  }}
/>

      {/* QR Code Panel */}
      {url && (
        <div className="qr-wrapper" ref={qrRef}>
          <div className="qr-panel">
            <QRCodeCanvas
              value={url}
              size={200}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
            />
          </div>
        </div>
      )}

      {/* Download Buttons */}
      <div className="button-group">
        <button onClick={downloadPNG} disabled={!url}>
          Download PNG
        </button>
        <button onClick={downloadPDF} disabled={!url}>
          Download PDF
        </button>
      </div>

      {/* Mall Input */}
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
        <button onClick={() => setFromTemplate(mallTemplate, mallId)}>
          Set Mall URL
        </button>
      </div>

      {/* Temple Input */}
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
        <button onClick={() => setFromTemplate(templeTemplate, templeId)}>
          Set Temple URL
        </button>
      </div>

      {/* Railway Input */}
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
        <button onClick={() => setFromTemplate(railwayTemplate, railwayId)}>
          Set Railway URL
        </button>
      </div>
    </div>
  );
}

export default App;
