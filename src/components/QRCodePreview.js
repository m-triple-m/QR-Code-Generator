"use client";

import { QRCodeCanvas } from "qrcode.react";
import { useRef } from "react";

export default function QRCodePreview({ value, fgColor, bgColor, size, level, logo }) {
  const qrRef = useRef();

  const handleDownload = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (canvas) {
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = "qrcode.png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  return (
    <div className="glass-panel qr-preview-container">
      {value ? (
        <>
          <div className="qr-wrapper" ref={qrRef}>
            <QRCodeCanvas
              value={value}
              size={size}
              bgColor={bgColor}
              fgColor={fgColor}
              level={level}
              includeMargin={true}
              imageSettings={
                logo
                  ? {
                      src: logo,
                      height: size * 0.2,
                      width: size * 0.2,
                      excavate: true,
                    }
                  : undefined
              }
            />
          </div>
          <button className="btn" onClick={handleDownload}>
            Download Image
          </button>
        </>
      ) : (
        <div className="qr-placeholder">
          Enter a URL to generate
        </div>
      )}
    </div>
  );
}
