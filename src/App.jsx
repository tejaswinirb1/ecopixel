import React, { useState, useEffect, useRef } from 'react';
import { Upload, Leaf, Wind, AlertCircle, CheckCircle, BarChart3, RefreshCw, Image as ImageIcon, Smartphone, Globe, ArrowRight, Zap, Sparkles, Download, ArrowRightLeft, Trash2 } from 'lucide-react';

// --- Component: Header ---
const Header = () => (
  <header className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white py-6 px-4 shadow-lg">
    <div className="max-w-4xl mx-auto flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <Leaf className="h-8 w-8 text-emerald-300" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">EcoPixel</h1>
          <p className="text-emerald-200 text-xs uppercase tracking-wider font-semibold">Digital Carbon Analyzer</p>
        </div>
      </div>
      <div className="hidden md:flex items-center text-sm text-emerald-100 space-x-6">
        <span className="flex items-center"><Wind className="w-4 h-4 mr-1" /> CO2e Estimation</span>
        <span className="flex items-center"><Zap className="w-4 h-4 mr-1" /> Energy Impact</span>
      </div>
    </div>
  </header>
);

// --- Component: Footer ---
const Footer = () => (
  <footer className="bg-gray-50 text-gray-500 py-8 mt-12 border-t">
    <div className="max-w-4xl mx-auto px-4 text-center text-sm">
      <p>© {new Date().getFullYear()} EcoPixel Analyzer. Calculated based on global average digital transmission energy intensities.</p>
    </div>
  </footer>
);

// --- Main App Component ---
export default function App() {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  
  // Optimization State
  const [isFixing, setIsFixing] = useState(false);
  const [optimizedFile, setOptimizedFile] = useState(null);
  const [optimizedReport, setOptimizedReport] = useState(null);
  
  const fileInputRef = useRef(null);

  // Constants for calculations (Heuristics based on Sustainable Web Design models)
  const G_CO2_PER_MB = 0.36; 

  const handleFile = (selectedFile) => {
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setReport(null);
      setOptimizedFile(null);
      setOptimizedReport(null);
      startAnalysis(selectedFile);
    } else {
      alert("Please upload a valid image file.");
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const startAnalysis = (file) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const stats = calculateStats(file);
      setReport(stats);
      setIsAnalyzing(false);
    }, 1500);
  };

  const calculateStats = (file) => {
    const sizeInMB = file.size / (1024 * 1024);
    const estimatedEmissions = (sizeInMB * G_CO2_PER_MB).toFixed(4);
    const format = file.type.split('/')[1].toUpperCase();
    
    let score = 100;
    let grade = 'A';
    let color = 'text-emerald-600';
    
    if (sizeInMB > 5) { score -= 60; grade = 'F'; color = 'text-red-600'; }
    else if (sizeInMB > 2) { score -= 40; grade = 'D'; color = 'text-orange-600'; }
    else if (sizeInMB > 1) { score -= 20; grade = 'C'; color = 'text-yellow-600'; }
    else if (sizeInMB > 0.5) { score -= 10; grade = 'B'; color = 'text-lime-600'; }

    const inefficientFormats = ['BMP', 'TIFF'];
    if (inefficientFormats.includes(format)) score -= 10;

    const tips = [];
    if (sizeInMB > 0.5) tips.push({ title: "Compress Image", desc: "Using lossy compression can reduce size by 70% without visible quality loss.", impact: "High" });
    if (format === 'PNG' && sizeInMB > 1) tips.push({ title: "Convert to JPEG or WebP", desc: "PNGs are lossless and heavy. For photos, WebP is far more efficient.", impact: "High" });
    if (sizeInMB > 0.2) tips.push({ title: "Resize Dimensions", desc: "If this is for web display, a width of 1920px is usually max needed.", impact: "Medium" });
    if (file.name.includes('copy') || file.name.includes(' (1)')) tips.push({ title: "Delete Duplicates", desc: "This file appears to be a duplicate.", impact: "Low" });

    return {
      sizeMB: sizeInMB.toFixed(2),
      emissions: estimatedEmissions,
      format: format,
      score: Math.max(0, score),
      grade,
      gradeColor: color,
      tips
    };
  };

  // --- Image Optimization Logic (Canvas based) ---
  const fixImage = async () => {
    if (!file) return;
    setIsFixing(true);

    // Create an image object to draw to canvas
    const img = new Image();
    img.src = previewUrl;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      
      // Resize logic: Max width 1600px
      const MAX_WIDTH = 1600;
      if (width > MAX_WIDTH) {
        height = (height * MAX_WIDTH) / width;
        width = MAX_WIDTH;
      }
      
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext('2d');
      
      // Fill with white background (important for PNG -> JPEG transparency)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);
      
      ctx.drawImage(img, 0, 0, width, height);
      
      // Compress to JPEG at 0.75 quality
      canvas.toBlob((blob) => {
        if (blob) {
          const newFile = new File([blob], `eco_optimized_${file.name.split('.')[0]}.jpg`, { type: 'image/jpeg' });
          setOptimizedFile(newFile);
          setOptimizedReport(calculateStats(newFile));
          setIsFixing(false);
        }
      }, 'image/jpeg', 0.75);
    };
  };

  const downloadOptimized = () => {
    if (optimizedFile) {
      const url = URL.createObjectURL(optimizedFile);
      const a = document.createElement('a');
      a.href = url;
      a.download = optimizedFile.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const reset = () => {
    setFile(null);
    setPreviewUrl(null);
    setReport(null);
    setOptimizedFile(null);
    setOptimizedReport(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 flex flex-col">
      <Header />

      <main className="flex-grow max-w-5xl w-full mx-auto p-6">
        
        {/* Intro Section */}
        {!file && (
          <div className="text-center py-12 animate-fade-in">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What is the carbon cost of your photo?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-lg">
              Every digital asset requires energy to store and transmit. 
              Upload a photograph to estimate its digital carbon footprint and learn how to reduce it.
            </p>
          </div>
        )}

        {/* Upload Area */}
        {!file && (
          <div 
            className={`relative border-4 border-dashed rounded-3xl p-12 text-center transition-all duration-300 ease-in-out cursor-pointer group
              ${dragActive ? "border-emerald-500 bg-emerald-50 scale-102" : "border-gray-300 bg-white hover:border-emerald-400 hover:bg-gray-50"}
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
          >
            <input 
              ref={fileInputRef}
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleChange} 
            />
            
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="p-4 bg-emerald-100 rounded-full group-hover:bg-emerald-200 transition-colors">
                <Upload className="w-10 h-10 text-emerald-700" />
              </div>
              <div>
                <p className="text-xl font-semibold text-gray-700">Click or drag file to upload</p>
                <p className="text-sm text-gray-500 mt-1">Supports JPG, PNG, WEBP, BMP</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isAnalyzing && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
            <h3 className="text-xl font-semibold text-gray-700">Analyzing Pixel Density...</h3>
            <p className="text-gray-500">Calculating transmission energy costs</p>
          </div>
        )}

        {/* Results Dashboard */}
        {report && !isAnalyzing && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up">
            
            {/* Left Column: Image Preview & Grade */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
                <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 mb-4">
                   <img src={previewUrl} alt="Uploaded" className="w-full h-full object-cover" />
                </div>
                <div className="text-center">
                  <p className="text-gray-500 text-sm mb-1">Sustainability Grade</p>
                  <div className={`text-6xl font-black ${report.gradeColor}`}>{report.grade}</div>
                  <p className="text-sm text-gray-400 mt-2">Based on file efficiency</p>
                </div>
              </div>
              
              <button 
                onClick={reset} 
                className="w-full py-3 flex items-center justify-center space-x-2 bg-gray-800 hover:bg-gray-900 text-white rounded-xl transition-colors font-medium"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Analyze Another</span>
              </button>
            </div>

            {/* Right Column: Data & Recommendations */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Main Metrics */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 border-b px-6 py-4 flex justify-between items-center">
                  <h3 className="font-bold text-gray-800 flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-emerald-600" /> Analysis Report
                  </h3>
                  <span className="text-xs font-mono bg-gray-200 px-2 py-1 rounded text-gray-600">{report.format}</span>
                </div>
                
                <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                    <p className="text-sm text-emerald-800 mb-1">File Size</p>
                    <p className="text-2xl font-bold text-emerald-900">{report.sizeMB} <span className="text-sm font-normal">MB</span></p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="text-sm text-blue-800 mb-1">Est. CO2 per View</p>
                    <p className="text-2xl font-bold text-blue-900">{report.emissions} <span className="text-sm font-normal">g</span></p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-xl border border-orange-100">
                     <p className="text-sm text-orange-800 mb-1">Comparison</p>
                     <p className="text-xs text-orange-900 mt-2 leading-snug">
                       Equivalent to charging a smartphone <span className="font-bold">{(report.emissions * 0.2).toFixed(1)}%</span>
                     </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="text-xs text-gray-400 italic">
                    *Calculations assume standard network transfer energy intensities. 1 MB transferred ≈ {G_CO2_PER_MB}g CO2.
                  </div>
                </div>
              </div>

              {/* Optimized Result Card (If Fixed) */}
              {optimizedReport && (
                <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl shadow-md border border-emerald-200 p-6 animate-fade-in-up">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-emerald-900 flex items-center text-lg">
                      <Sparkles className="w-5 h-5 mr-2 text-emerald-600" /> Optimized Result
                    </h3>
                    <span className="bg-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
                      Saved {((1 - (optimizedReport.sizeMB / report.sizeMB)) * 100).toFixed(0)}%
                    </span>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Comparison Stats */}
                    <div className="flex-1 w-full grid grid-cols-3 gap-4 text-center">
                      <div>
                         <p className="text-xs text-gray-500 mb-1">Size</p>
                         <div className="flex items-center justify-center space-x-2">
                           <span className="text-gray-400 line-through text-sm">{report.sizeMB}</span>
                           <ArrowRight className="w-3 h-3 text-emerald-500" />
                           <span className="font-bold text-emerald-700">{optimizedReport.sizeMB} MB</span>
                         </div>
                      </div>
                      <div>
                         <p className="text-xs text-gray-500 mb-1">CO2</p>
                         <div className="flex items-center justify-center space-x-2">
                           <span className="text-gray-400 line-through text-sm">{report.emissions}</span>
                           <ArrowRight className="w-3 h-3 text-emerald-500" />
                           <span className="font-bold text-emerald-700">{optimizedReport.emissions} g</span>
                         </div>
                      </div>
                      <div>
                         <p className="text-xs text-gray-500 mb-1">Grade</p>
                         <div className="flex items-center justify-center space-x-2">
                           <span className={`font-bold ${report.gradeColor}`}>{report.grade}</span>
                           <ArrowRight className="w-3 h-3 text-emerald-500" />
                           <span className={`font-bold ${optimizedReport.gradeColor}`}>{optimizedReport.grade}</span>
                         </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button 
                      onClick={downloadOptimized}
                      className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-emerald-200 transition-all flex items-center justify-center space-x-2 whitespace-nowrap"
                    >
                      <Download className="w-5 h-5" />
                      <span>Download Optimized</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Recommendations & Fix It UI */}
              {!optimizedReport && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-800 flex items-center">
                      <CheckCircle className="w-5 h-5 mr-2 text-teal-600" /> Measures to Reduce Impact
                    </h3>
                  </div>
                  
                  {report.tips.length > 0 ? (
                    <div className="space-y-4">
                      {/* Auto Fix Call to Action */}
                      {report.grade !== 'A' && (
                         <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center">
                               <div className="p-2 bg-indigo-100 rounded-lg mr-3">
                                  <Sparkles className="w-5 h-5 text-indigo-600" />
                               </div>
                               <div>
                                  <h4 className="font-bold text-indigo-900 text-sm">Fix it instantly?</h4>
                                  <p className="text-xs text-indigo-700 mt-0.5">Convert to efficient JPEG & Compress</p>
                               </div>
                            </div>
                            <button 
                              onClick={fixImage}
                              disabled={isFixing}
                              className="w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center"
                            >
                              {isFixing ? (
                                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                              ) : (
                                <ArrowRightLeft className="w-4 h-4 mr-2" />
                              )}
                              {isFixing ? 'Optimizing...' : 'Fix it Now'}
                            </button>
                         </div>
                      )}

                      {report.tips.map((tip, idx) => (
                        <div key={idx} className="flex items-start p-4 rounded-xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50 transition-all">
                          <div className="mr-4 mt-1">
                             {tip.impact === 'High' && <AlertCircle className="w-5 h-5 text-red-500" />}
                             {tip.impact === 'Medium' && <ArrowRight className="w-5 h-5 text-orange-500" />}
                             {tip.impact === 'Low' && <Leaf className="w-5 h-5 text-green-500" />}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800 text-sm">{tip.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{tip.desc}</p>
                          </div>
                          <span className={`ml-auto text-xs font-bold px-2 py-1 rounded uppercase tracking-wide
                            ${tip.impact === 'High' ? 'bg-red-100 text-red-700' : 
                              tip.impact === 'Medium' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}
                          `}>
                            {tip.impact} Impact
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                     <div className="flex flex-col items-center justify-center py-6 text-center">
                       <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                       </div>
                       <h4 className="font-semibold text-gray-800">Great Job!</h4>
                       <p className="text-gray-500 text-sm mt-1">This image is already highly optimized.</p>
                     </div>
                  )}
                </div>
              )}

              {/* Context Card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-5 rounded-2xl">
                    <div className="flex items-start justify-between">
                        <div>
                           <p className="text-indigo-100 text-sm font-medium mb-1">Did you know?</p>
                           <p className="text-sm leading-relaxed">The internet accounts for ~3.7% of global greenhouse emissions, similar to the airline industry.</p>
                        </div>
                        <Globe className="w-8 h-8 text-indigo-300 opacity-50" />
                    </div>
                 </div>
                 <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white p-5 rounded-2xl">
                    <div className="flex items-start justify-between">
                        <div>
                           <p className="text-gray-400 text-sm font-medium mb-1">Storage Cost</p>
                           <p className="text-sm leading-relaxed">Storing 1GB of data for a year produces ~0.2kg of CO2. Delete unused photos!</p>
                        </div>
                        <Smartphone className="w-8 h-8 text-gray-500 opacity-50" />
                    </div>
                 </div>
              </div>

            </div>
          </div>
        )}
      </main>
      <Footer />
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
      `}</style>
    </div>
  );
}