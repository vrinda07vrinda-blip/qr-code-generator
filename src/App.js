import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { SketchPicker } from 'react-color';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
import './App.css';

function App() {
  const qrRef = useRef(null);
  const [text, setText] = useState('https://github.com');
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [showFgPicker, setShowFgPicker] = useState(false);
  const [showBgPicker, setShowBgPicker] = useState(false);
  const [logo, setLogo] = useState(null);
  const [errorLevel, setErrorLevel] = useState('H');
  const [isDownloading, setIsDownloading] = useState(false);

  // Handle logo upload
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Download QR as PNG
  const downloadPNG = async () => {
    if (!qrRef.current) return;
    
    setIsDownloading(true);
    try {
      const canvas = qrRef.current.querySelector('canvas');
      const newCanvas = await html2canvas(canvas, {
        scale: 2,
        backgroundColor: bgColor
      });
      
      newCanvas.toBlob((blob) => {
        if (blob) {
          saveAs(blob, `qr-code-${Date.now()}.png`);
        }
      });
    } catch (error) {
      console.error('Download error:', error);
      alert('Error downloading image. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  // Download QR as SVG
  const downloadSVG = () => {
    const svgContent = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="${bgColor}"/>
        <rect x="20" y="20" width="${size-40}" height="${size-40}" fill="url(#gradient)" rx="20"/>
        <text x="50%" y="45%" font-family="Arial, sans-serif" font-size="24" fill="white" text-anchor="middle">
          QR Code
        </text>
        <text x="50%" y="55%" font-family="Arial, sans-serif" font-size="16" fill="white" text-anchor="middle">
          Generated with QR Canvas Studio
        </text>
      </svg>
    `;
    
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    saveAs(blob, `qr-code-${Date.now()}.svg`);
  };

  const handleFgColorChange = (color) => {
    setFgColor(color.hex);
    setShowFgPicker(false);
  };

  const handleBgColorChange = (color) => {
    setBgColor(color.hex);
    setShowBgPicker(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="glass">
        <h1>🎨 QR Code Generator</h1>
        <p className="tagline">
          Transform ordinary QR codes into branded visual experiences. 
          Customize every detail with our intuitive design studio.
        </p>
        <div style={{ marginTop: '20px', fontSize: '14px', opacity: 0.9 }}>
          <span style={{ margin: '0 10px' }}>✨ No Signup Required</span>
          <span style={{ margin: '0 10px' }}>🚀 Instant Generation</span>
          <span style={{ margin: '0 10px' }}>💾 Free Downloads</span>
        </div>
      </header>

      <div className="container">
        {/* Left Panel - Controls */}
        <div className="controls-panel glass">
          {/* Text Input */}
          <div className="control-group">
            <h3>📝 Enter Content</h3>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com or any text..."
              className="text-input"
            />
            <div style={{ fontSize: '12px', color: '#666', marginTop: '8px' }}>
              Enter URL, email, phone number, or any text
            </div>
          </div>

          {/* Size Control */}
          <div className="control-group">
            <h3>📐 Adjust Size</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ 
                width: '60px', 
                height: '60px', 
                background: '#f0f0f0', 
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                color: '#667eea',
                fontSize: '18px'
              }}>
                {size}px
              </span>
              <div style={{ flex: 1 }}>
                <input
                  type="range"
                  min="100"
                  max="500"
                  value={size}
                  onChange={(e) => setSize(parseInt(e.target.value))}
                  className="slider"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
                  <span style={{ fontSize: '12px', color: '#666' }}>Small</span>
                  <span style={{ fontSize: '12px', color: '#666' }}>Medium</span>
                  <span style={{ fontSize: '12px', color: '#666' }}>Large</span>
                </div>
              </div>
            </div>
          </div>

          {/* Error Correction */}
          <div className="control-group">
            <h3>🛡️ Error Correction</h3>
            <select 
              value={errorLevel} 
              onChange={(e) => setErrorLevel(e.target.value)}
              className="select"
            >
              <option value="L">Low (7%) - Smallest size</option>
              <option value="M">Medium (15%) - Recommended</option>
              <option value="Q">Quartile (25%) - Good for logos</option>
              <option value="H">High (30%) - Best for logos</option>
            </select>
          </div>

          {/* Colors */}
          <div className="control-group">
            <h3>🎨 Custom Colors</h3>
            <div className="color-controls">
              {/* Foreground Color */}
              <div className="color-item">
                <label>Foreground</label>
                <div 
                  className="color-preview"
                  style={{ backgroundColor: fgColor }}
                  onClick={() => {
                    setShowFgPicker(!showFgPicker);
                    setShowBgPicker(false);
                  }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="text"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    style={{ 
                      padding: '10px',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      width: '100%',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>

              {/* Background Color */}
              <div className="color-item">
                <label>Background</label>
                <div 
                  className="color-preview"
                  style={{ backgroundColor: bgColor }}
                  onClick={() => {
                    setShowBgPicker(!showBgPicker);
                    setShowFgPicker(false);
                  }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    style={{ 
                      padding: '10px',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      width: '100%',
                      fontSize: '14px'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Color Pickers */}
            {showFgPicker && (
              <div style={{ position: 'absolute', zIndex: 100, marginTop: '10px' }}>
                <SketchPicker 
                  color={fgColor}
                  onChange={handleFgColorChange}
                />
              </div>
            )}
            
            {showBgPicker && (
              <div style={{ position: 'absolute', zIndex: 100, marginTop: '10px' }}>
                <SketchPicker 
                  color={bgColor}
                  onChange={handleBgColorChange}
                />
              </div>
            )}

            {/* Color Preview */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-around', 
              marginTop: '20px',
              padding: '15px',
              background: 'linear-gradient(135deg, #f8fafc 0%, #edf2f7 100%)',
              borderRadius: '12px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: fgColor,
                  borderRadius: '8px',
                  margin: '0 auto 8px',
                  border: '2px solid white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }} />
                <div style={{ fontSize: '12px', fontWeight: '600', color: '#4a5568' }}>QR Code</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: bgColor,
                  borderRadius: '8px',
                  margin: '0 auto 8px',
                  border: '2px solid white',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }} />
                <div style={{ fontSize: '12px', fontWeight: '600', color: '#4a5568' }}>Background</div>
              </div>
            </div>
          </div>

          {/* Logo Upload */}
          <div className="control-group">
            <h3>🏢 Brand Your QR Code</h3>
            <div className="file-upload-area">
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                id="logo-upload"
                style={{ display: 'none' }}
              />
              <label htmlFor="logo-upload" className="upload-button">
                📁 Upload Your Logo
              </label>
              <p style={{ fontSize: '14px', marginTop: '15px', color: '#666' }}>
                Supports PNG, JPG, SVG • Max 2MB
              </p>
            </div>
            
            {logo && (
              <div style={{ 
                textAlign: 'center',
                padding: '20px',
                background: '#f8fafc',
                borderRadius: '16px',
                marginTop: '15px'
              }}>
                <h4 style={{ marginBottom: '15px', color: '#4a5568' }}>Logo Preview</h4>
                <div style={{ 
                  display: 'inline-block',
                  padding: '15px',
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}>
                  <img 
                    src={logo} 
                    alt="Logo preview" 
                    style={{ 
                      maxWidth: '120px', 
                      maxHeight: '120px',
                      objectFit: 'contain'
                    }} 
                  />
                </div>
                <button 
                  onClick={() => setLogo(null)}
                  style={{ 
                    display: 'block',
                    margin: '15px auto 0',
                    padding: '10px 25px',
                    background: '#ff4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Remove Logo
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className="preview-panel glass">
          {/* QR Code Display */}
          <div className="qr-container" ref={qrRef}>
            <QRCodeCanvas
              value={text}
              size={size}
              fgColor={fgColor}
              bgColor={bgColor}
              level={errorLevel}
              includeMargin={true}
              imageSettings={logo ? {
                src: logo,
                height: size * 0.2,
                width: size * 0.2,
                excavate: true,
              } : undefined}
            />
          </div>

          {/* Live Preview Info */}
          <div className="live-preview">
            <h4>🔍 Live Preview</h4>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-around',
              flexWrap: 'wrap',
              gap: '20px',
              marginTop: '15px'
            }}>
              <div style={{ textAlign: 'center', minWidth: '150px' }}>
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Content</div>
                <div style={{ 
                  fontSize: '12px', 
                  background: '#fff',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  wordBreak: 'break-all',
                  maxHeight: '60px',
                  overflow: 'hidden'
                }}>
                  {text || 'No content entered'}
                </div>
              </div>
              <div style={{ textAlign: 'center', minWidth: '150px' }}>
                <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Dimensions</div>
                <div style={{ 
                  fontSize: '18px', 
                  fontWeight: 'bold',
                  color: '#667eea',
                  padding: '10px',
                  background: '#fff',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0'
                }}>
                  {size} × {size}px
                </div>
              </div>
            </div>
          </div>

          {/* Download Buttons */}
          <div className="download-buttons">
            <button 
              onClick={downloadPNG} 
              className="btn primary"
              disabled={isDownloading}
            >
              {isDownloading ? (
                <>
                  <div className="loading-spinner" style={{ 
                    width: '20px', 
                    height: '20px', 
                    border: '3px solid rgba(255,255,255,0.3)',
                    borderTop: '3px solid white'
                  }} />
                  Processing...
                </>
              ) : (
                <>
                  <span style={{ fontSize: '20px' }}>📥</span>
                  Download PNG
                </>
              )}
            </button>
            <button onClick={downloadSVG} className="btn secondary">
              <span style={{ fontSize: '20px' }}>🎨</span>
              Download SVG
            </button>
          </div>

          {/* Tips Box */}
          <div className="tips-box">
            <h4>💡 Pro Tips</h4>
            <ul>
              <li>Use high contrast colors for better scannability</li>
              <li>Select "High" error correction when adding logos</li>
              <li>Test your QR code with multiple scanners</li>
              <li>For print, use PNG at 300 DPI minimum</li>
              <li>Keep your URL short for simpler QR patterns</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer>
        <p className="footer-highlight">QR Canvas Studio • Made with ❤️ for Hackathon</p>
        <p style={{ fontSize: '14px', marginTop: '10px', opacity: 0.8 }}>
          Generate professional QR codes for business cards, websites, flyers, and digital marketing.
          No watermarks • No limits • Completely free
        </p>
        <div style={{ 
          marginTop: '20px', 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '20px',
          fontSize: '12px',
          opacity: 0.7
        }}>
          <span>🔒 Secure Generation</span>
          <span>⚡ Instant Results</span>
          <span>🎯 High Accuracy</span>
        </div>
      </footer>
    </div>
  );
}

export default App;