"use client";

import { useState } from "react";
import CustomizationForm from "../components/CustomizationForm";
import QRCodePreview from "../components/QRCodePreview";

export default function Home() {
  const [config, setConfig] = useState({
    value: "https://example.com",
    fgColor: "#1f005c",
    bgColor: "#ffffff",
    size: 256,
    level: "H",
    logo: "",
  });

  return (
    <main className="container">
      <div className="header">
        <h1>QR Code Studio</h1>
        <p>Design stunning, custom QR codes in seconds</p>
      </div>
      
      <div className="main-content">
        <CustomizationForm config={config} onChange={setConfig} />
        <QRCodePreview {...config} />
      </div>
      
      <div className="footer">
        Powered by Next.js & qrcode.react
      </div>
    </main>
  );
}
