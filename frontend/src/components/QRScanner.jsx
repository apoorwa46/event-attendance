import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import QrScanner from "qr-scanner";

const QRScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const videoRef = useRef(null);
  const scannerRef = useRef(null);

  // Start camera scanning
  const startCameraScanning = async () => {
    try {
      setError("");
      setResult(null);
      setScanning(true);

      await new Promise((resolve) => requestAnimationFrame(resolve));

      if (!videoRef.current) {
        throw new Error("Video element is not ready yet.");
      }

      const scanner = new QrScanner(
        videoRef.current,
        (qrResult) => {
          scanner.stop();
          setScanning(false);
          processQRData(qrResult.data);
        },
        { highlightScanRegion: true }
      );

      scannerRef.current = scanner;

      if (videoRef.current) {
        videoRef.current.setAttribute("playsinline", "true");
        videoRef.current.disablePictureInPicture = true;
      }

      await scanner.start();
    } catch (err) {
      console.error("Camera error:", err);
      setError("Couldn’t access your camera. Please check permissions.");
      setScanning(false);
    }
  };

  //  Cleanup scanner on unmount
  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop();
      }
    };
  }, []);

  //  Send QR data to backend for attendance
  const processQRData = async (qrData) => {
    try {
      setLoading(true);
      setError("");

     // axios.post("http://localhost:5000/api/participants/attendance", { qrData })

      const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";
      const response = await axios.post(`${API_BASE}/api/participants/attendance`, { qrData });


      if (response.data.success) {
        setResult({
          success: true,
          message: response.data.message,
          participant: response.data.participant,
          alreadyMarked: response.data.alreadyMarked,
        });
      } else {
        setResult({ success: false, message: response.data.error });
      }
    } catch (err) {
      console.error("Attendance error:", err);
      const msg = err.response?.data?.error || "Failed to mark attendance.";
      setError(msg);
      setResult({ success: false, message: msg });
    } finally {
      setLoading(false);
    }
  };

  // Manual entry fallback
  const handleManualInput = () => {
    const qrData = prompt("Enter QR code data (JSON format):");
    if (qrData) {
      processQRData(qrData);
    }
  };

  // 🔄 Reset everything
  const resetScanner = () => {
    setResult(null);
    setError("");
    setScanning(false);
    if (scannerRef.current) scannerRef.current.stop();
  };

  return (
    <div className="scanner-container">
      <div className="scanner-card">
        <div className="scanner-header">
          <h2>📱 QR Code Attendance Scanner</h2>
          <p>Quickly mark attendance by scanning participant QR codes</p>
        </div>

        {/* ✅ Options (when not scanning or showing result) */}
        {!result && !scanning && (
          <div className="scanner-options">
            <div className="scan-option">
              <button
                className="scan-btn camera-btn"
                onClick={startCameraScanning}
                disabled={loading}
              >
                📷 Scan with Camera
              </button>
              <p>Use your device camera</p>
            </div>

            <div className="scan-option">
              <button
                className="scan-btn manual-btn"
                onClick={handleManualInput}
                disabled={loading}
              >
                ⌨️ Manual Input
              </button>
              <p>Enter data yourself</p>
            </div>
          </div>
        )}

        {/*  Live camera view */}
        {scanning && (
          <div className="camera-view">
            <video ref={videoRef} style={{ width: "100%" }} />
            <button className="stop-btn" onClick={resetScanner}>
              ✖ Stop Scanning
            </button>
          </div>
        )}

        {/* ⏳ Loading */}
        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Processing QR code...</p>
          </div>
        )}

        {/* ❌ Error */}
        {error && !result && (
          <div className="error-result">
            <div className="result-icon error-icon">❌</div>
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button className="retry-btn" onClick={resetScanner}>
              🔄 Try Again
            </button>
          </div>
        )}

        {/* ✅ Result */}
        {result && (
          <div
            className={`scan-result ${result.success ? "success" : "error"}`}
          >
            <div
              className={`result-icon ${
                result.success ? "success-icon" : "error-icon"
              }`}
            >
              {result.success ? "✅" : "❌"}
            </div>

            <h3>{result.success ? "Attendance Marked" : "Failed"}</h3>
            <p>{result.message}</p>

            {result.success && result.participant && (
              <div className="participant-info">
                <div>
                  <b>👤 Name:</b> {result.participant.name}
                </div>
                <div>
                  <b>✉️ Email:</b> {result.participant.email}
                </div>
                <div>
                  <b>🎫 ID:</b> {result.participant.registrationId}
                </div>
                {result.participant.attendanceTime && (
                  <div>
                    <b>⏰ Time:</b>{" "}
                    {new Date(
                      result.participant.attendanceTime
                    ).toLocaleString()}
                  </div>
                )}
                {result.alreadyMarked && (
                  <div className="warning-badge">⚠️ Already marked</div>
                )}
              </div>
            )}

            <button className="scan-again-btn" onClick={resetScanner}>
              🔄 Scan Another
            </button>
          </div>
        )}
      </div>

      {/* 🧪 Demo Data */}
      <div className="demo-section">
        <h3>🧪 Try with Sample QR Data</h3>
        <div className="sample-data">
          <code>
            {"{"}"registrationId":"REG123456789","email":"john@example.com","name":"John Doe"{"}"}
          </code>
          <button
            className="copy-btn"
            onClick={() => {
              navigator.clipboard.writeText(
                '{"registrationId":"REG123456789","email":"john@example.com","name":"John Doe"}'
              );
              alert("Copied sample QR data!");
            }}
          >
            📋 Copy
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRScanner;
