import React from 'react';

const QRCodeDisplay = ({ data, onBack }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = data.qrCode;
    link.download = `qr-code-${data.registrationId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Event QR Code - ${data.name}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              text-align: center;
              padding: 20px;
              margin: 0;
            }
            .print-container {
              max-width: 400px;
              margin: 0 auto;
              border: 2px solid #333;
              border-radius: 10px;
              padding: 30px;
            }
            h1 { color: #2563eb; margin-bottom: 10px; }
            h2 { color: #333; margin: 20px 0; }
            .qr-code { margin: 20px 0; }
            .details {
              background: #f8fafc;
              padding: 15px;
              border-radius: 8px;
              margin: 20px 0;
            }
            .detail-row {
              margin: 8px 0;
              font-weight: bold;
            }
            .footer {
              margin-top: 30px;
              font-size: 14px;
              color: #666;
            }
          </style>
        </head>
        <body>
          <div class="print-container">
            <h1>🎯 Event Registration</h1>
            <h2>QR Code Ticket</h2>
            <div class="qr-code">
              <img src="${data.qrCode}" alt="QR Code" />
            </div>
            <div class="details">
              <div class="detail-row">👤 Name: ${data.name}</div>
              <div class="detail-row">✉️ Email: ${data.email}</div>
              <div class="detail-row">🎫 ID: ${data.registrationId}</div>
            </div>
            <div class="footer">
              <p>📱 Present this QR code at the event for attendance marking</p>
              <p>Generated on: ${new Date().toLocaleString()}</p>
            </div>
          </div>
        </body>
      </html>
    `;
    
    printWindow.document.open();
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="qr-container">
      <div className="qr-card">
        <div className="success-header">
          <div className="success-icon">✅</div>
          <h2>Registration Successful!</h2>
          <p>Your QR code has been generated</p>
        </div>

        <div className="participant-details">
          <div className="detail-item">
            <span className="detail-label">👤 Name:</span>
            <span className="detail-value">{data.name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">✉️ Email:</span>
            <span className="detail-value">{data.email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">🎫 Registration ID:</span>
            <span className="detail-value">{data.registrationId}</span>
          </div>
        </div>

        <div className="qr-code-section">
          <h3>Your QR Code</h3>
          <div className="qr-code-wrapper">
            <img 
              src={data.qrCode} 
              alt="QR Code" 
              className="qr-code-image"
            />
          </div>
          <p className="qr-instructions">
            📱 Present this QR code at the event venue for attendance marking
          </p>
        </div>

        <div className="action-buttons">
          <button 
            className="action-btn download-btn"
            onClick={handleDownload}
          >
            💾 Download QR
          </button>
          <button 
            className="action-btn print-btn"
            onClick={handlePrint}
          >
            🖨️ Print Ticket
          </button>
          <button 
            className="action-btn back-btn"
            onClick={onBack}
          >
            ← Back to Registration
          </button>
        </div>

        <div className="qr-footer">
          <div className="warning-box">
            <p>
              <strong>⚠️ Important:</strong> Keep this QR code safe and present it at the event.
              Do not share your QR code with others.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRCodeDisplay;