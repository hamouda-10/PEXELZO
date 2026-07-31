import React, { useState, useRef, useEffect } from 'react';
import { AnalysisReport, AITool, ImageMetadata, Language } from '../types';
import { translations } from '../lib/translations';
import { AI_TOOLS_LIST } from '../data/aiToolsList';
import { SAMPLE_IMAGES, SampleImage } from '../data/sampleImages';
import confetti from 'canvas-confetti';
import { 
  Upload, 
  Link as LinkIcon, 
  Clipboard, 
  Sparkles, 
  Wand2, 
  Check, 
  AlertCircle, 
  Maximize2, 
  Sliders, 
  Download, 
  RotateCw, 
  RotateCcw, 
  FlipHorizontal, 
  FlipVertical, 
  Eraser, 
  Layers, 
  ShieldCheck, 
  RefreshCw, 
  Save, 
  Eye, 
  FileText, 
  CheckCircle2, 
  ChevronRight,
  Info
} from 'lucide-react';

interface WorkspaceViewProps {
  lang: Language;
  onSaveProject: (title: string, originalUrl: string, processedUrl: string, toolUsed: string) => void;
  initialImageUrl?: string;
}

export const WorkspaceView: React.FC<WorkspaceViewProps> = ({ lang, onSaveProject, initialImageUrl }) => {
  const t = translations[lang];

  // Image & Processing States
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(initialImageUrl || null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(initialImageUrl || null);
  const [metadata, setMetadata] = useState<ImageMetadata | null>(null);
  
  // Vision Analysis State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);

  // Tool State
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedTool, setSelectedTool] = useState<AITool | null>(AI_TOOLS_LIST[0]);
  const [toolOptions, setToolOptions] = useState<Record<string, any>>({});
  const [isProcessingTool, setIsProcessingTool] = useState(false);

  // URL Import Modal State
  const [importUrlInput, setImportUrlInput] = useState('');
  const [showUrlInput, setShowUrlInput] = useState(false);

  // Editor View Mode
  const [viewMode, setViewMode] = useState<'split' | 'processed' | 'original'>('split');
  const [splitPos, setSplitPos] = useState(50);

  // Canvas Adjustments State
  const [adjustments, setAdjustments] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    sharpness: 100,
    blur: 0,
    temperature: 0,
    rotation: 0,
    flipH: false,
    flipV: false,
  });

  // Magic Eraser Inpainting Brush Canvas
  const [isBrushing, setIsBrushing] = useState(false);
  const [brushSize, setBrushSize] = useState(25);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Export State
  const [exportFormat, setExportFormat] = useState<'png' | 'jpeg' | 'webp' | 'pdf'>('png');
  const [exportQuality, setExportQuality] = useState(95);
  const [exportDpi, setExportDpi] = useState(300);
  const [includeWatermark, setIncludeWatermark] = useState(false);

  // Inspect Image Metadata when URL changes
  useEffect(() => {
    if (!originalImageUrl) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = originalImageUrl;
    img.onload = () => {
      const w = img.naturalWidth || 1920;
      const h = img.naturalHeight || 1080;
      const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
      const common = gcd(w, h);
      const aspect = `${Math.round(w / common)}:${Math.round(h / common)}`;

      setMetadata({
        name: 'Image_' + Date.now() + '.png',
        size: Math.round(w * h * 0.75),
        type: 'image/png',
        width: w,
        height: h,
        aspectRatio: aspect,
        dpi: 300,
        colorSpace: 'sRGB IEC61966-2.1',
      });
    };

    // Auto trigger Gemini Vision Analysis
    runVisionAnalysis(originalImageUrl);
  }, [originalImageUrl]);

  // Handle Clipboard Paste
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.indexOf('image') !== -1) {
          const file = item.getAsFile();
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              if (event.target?.result) {
                const url = event.target.result as string;
                setOriginalImageUrl(url);
                setProcessedImageUrl(url);
              }
            };
            reader.readAsDataURL(file);
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  // Run Gemini Vision Analysis via backend /api/analyze-image
  const runVisionAnalysis = async (imgUrl: string) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: imgUrl, mimeType: 'image/png' }),
      });
      const data = await res.json();
      if (data.report) {
        setAnalysisReport(data.report);

        // Auto select recommended tool if available
        if (data.report.recommendedTools?.length > 0) {
          const firstRecId = data.report.recommendedTools[0];
          const matchedTool = AI_TOOLS_LIST.find((t) => t.id === firstRecId);
          if (matchedTool) {
            setSelectedTool(matchedTool);
          }
        }
      }
    } catch (err) {
      console.error('Vision Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handle File Drop / Select
  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        const url = e.target.result as string;
        setOriginalImageUrl(url);
        setProcessedImageUrl(url);
      }
    };
    reader.readAsDataURL(file);
  };

  // Run Selected AI Tool via backend /api/process-ai-tool
  const handleExecuteTool = async () => {
    if (!originalImageUrl || !selectedTool) return;
    setIsProcessingTool(true);

    try {
      const res = await fetch('/api/process-ai-tool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: originalImageUrl,
          mimeType: 'image/png',
          toolId: selectedTool.id,
          options: toolOptions,
        }),
      });
      const data = await res.json();
      if (data.imageBase64) {
        setProcessedImageUrl(data.imageBase64);
      }
    } catch (err) {
      console.error('Tool execution error:', err);
    } finally {
      setIsProcessingTool(false);
    }
  };

  // Export & Download Processed Image
  const handleDownload = () => {
    if (!processedImageUrl) return;

    // Trigger canvas confetti celebration
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    const link = document.createElement('a');
    link.download = `PIXELZO_${selectedTool?.id || 'Enhanced'}_${Date.now()}.${exportFormat}`;
    link.href = processedImageUrl;
    link.click();
  };

  // Save to Projects
  const handleSaveToProjects = () => {
    if (!originalImageUrl || !processedImageUrl) return;

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
    });

    onSaveProject(
      metadata?.name || 'PIXELZO Project',
      originalImageUrl,
      processedImageUrl,
      selectedTool?.nameEn || 'AI Enhance'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-indigo-400" />
            <span>{t.studioTitle}</span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">{t.studioSubtitle}</p>
        </div>

        {/* Action Controls */}
        {originalImageUrl && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => runVisionAnalysis(originalImageUrl)}
              className="px-3.5 py-1.5 rounded-lg bg-[#0a0a0f] border border-white/10 hover:border-cyan-500/40 text-cyan-400 text-xs font-mono font-bold flex items-center gap-1.5 transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>{t.reAnalyze}</span>
            </button>

            <button
              onClick={() => setOriginalImageUrl(null)}
              className="px-3.5 py-1.5 rounded-lg bg-[#0a0a0f] border border-white/10 hover:border-rose-500/40 text-rose-400 text-xs font-mono font-bold transition-all"
            >
              Upload New
            </button>
          </div>
        )}
      </div>

      {/* SECTION 1: Image Loader & Dropzone (If no image loaded) */}
      {!originalImageUrl ? (
        <div className="space-y-6">
          {/* Main Drag & Drop Zone */}
          <div className="relative border border-dashed border-white/15 hover:border-indigo-500/60 rounded-xl p-8 sm:p-12 text-center bg-[#0a0a0f] hover:bg-[#07070b] transition-all duration-300 group">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
            
            <div className="max-w-md mx-auto space-y-3">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-indigo-500/20 via-purple-600/20 to-cyan-500/20 border border-white/10 mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="w-6 h-6 text-indigo-400" />
              </div>

              <div>
                <h3 className="text-base font-bold text-white">{t.dragDropAreaTitle}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{t.dragDropAreaSubtitle}</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold text-xs shadow-md shadow-indigo-500/20">
                  {t.browseFiles}
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowUrlInput(!showUrlInput);
                  }}
                  className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-xs flex items-center gap-1.5 border border-white/10"
                >
                  <LinkIcon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{t.urlImportTitle}</span>
                </button>
              </div>
            </div>
          </div>

          {/* URL Import Input */}
          {showUrlInput && (
            <div className="p-3 rounded-xl bg-[#0a0a0f] border border-white/10 flex items-center gap-2 max-w-xl mx-auto">
              <input
                type="url"
                placeholder={t.urlImportPlaceholder}
                value={importUrlInput}
                onChange={(e) => setImportUrlInput(e.target.value)}
                className="w-full bg-[#050508] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
              <button
                onClick={() => {
                  if (importUrlInput) {
                    setOriginalImageUrl(importUrlInput);
                    setProcessedImageUrl(importUrlInput);
                  }
                }}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 font-mono"
              >
                {t.urlImportBtn}
              </button>
            </div>
          )}

          {/* Sample Images Gallery */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest">{t.sampleImages}</h4>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {SAMPLE_IMAGES.map((sample) => (
                <div
                  key={sample.id}
                  onClick={() => {
                    setOriginalImageUrl(sample.url);
                    setProcessedImageUrl(sample.url);
                  }}
                  className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-cyan-500/60 cursor-pointer bg-[#0a0a0f] transition-all shadow-md"
                >
                  <img
                    src={sample.url}
                    alt={sample.nameEn}
                    className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/40 to-transparent p-2.5 flex flex-col justify-end">
                    <p className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {lang === 'ar' ? sample.nameAr : sample.nameEn}
                    </p>
                    <p className="text-[9px] text-slate-400 uppercase font-mono tracking-wider">{sample.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* SECTION 2: Image Loaded Workspace Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT SIDEBAR: Metadata & Gemini Vision Report (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            {/* Metadata Card */}
            {metadata && (
              <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2 text-xs">
                <div className="flex items-center justify-between font-bold text-white border-b border-white/10 pb-1.5">
                  <span className="truncate">{metadata.name}</span>
                  <span className="text-cyan-400 font-mono text-[10px]">{metadata.aspectRatio}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-slate-300 text-[11px]">
                  <div><span className="text-slate-500">{t.metaResolution}:</span> <p className="font-mono font-semibold text-white">{metadata.width} × {metadata.height}</p></div>
                  <div><span className="text-slate-500">{t.metaFileSize}:</span> <p className="font-mono font-semibold text-white">{(metadata.size / 1024 / 1024).toFixed(2)} MB</p></div>
                  <div><span className="text-slate-500">{t.metaFormat}:</span> <p className="font-mono font-semibold text-white uppercase">{metadata.type.split('/')[1]}</p></div>
                  <div><span className="text-slate-500">{t.metaDpi}:</span> <p className="font-mono font-semibold text-white">{metadata.dpi} DPI</p></div>
                </div>
              </div>
            )}

            {/* Gemini Vision Report Card */}
            <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">{t.analysisHeader}</h3>
                </div>
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  GEMINI VISION
                </span>
              </div>

              {isAnalyzing ? (
                <div className="py-6 text-center space-y-2">
                  <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs font-bold text-cyan-400 font-mono">{t.analyzingImage}</p>
                  <p className="text-[10px] text-slate-400">{t.analyzingDesc}</p>
                </div>
              ) : analysisReport ? (
                <div className="space-y-3 text-xs">
                  {/* Quality Score Bar */}
                  <div className="p-3 rounded-lg bg-[#050508] border border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300 font-semibold text-[11px]">{t.qualityScoreLabel}</span>
                      <span className="text-lg font-mono font-black text-cyan-400">{analysisReport.qualityScore}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full transition-all duration-500" 
                        style={{ width: `${analysisReport.qualityScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                    <div className="p-2.5 rounded-lg bg-[#050508] border border-white/10">
                      <span className="text-slate-500">{t.blurLevelLabel}</span>
                      <p className="font-bold text-white capitalize">{analysisReport.metrics.blur}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#050508] border border-white/10">
                      <span className="text-slate-500">{t.noiseLevelLabel}</span>
                      <p className="font-bold text-white capitalize">{analysisReport.metrics.noise}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#050508] border border-white/10">
                      <span className="text-slate-500">{t.facesDetectedLabel}</span>
                      <p className="font-bold text-cyan-400">{analysisReport.detectedFaces}</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#050508] border border-white/10">
                      <span className="text-slate-500">{t.imageDomainLabel}</span>
                      <p className="font-bold text-indigo-400 capitalize">{analysisReport.imageCategory}</p>
                    </div>
                  </div>

                  {/* Identified Defects */}
                  {analysisReport.detectedProblems?.length > 0 && (
                    <div className="space-y-1.5">
                      <h4 className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest">{t.detectedProblemsTitle}</h4>
                      <div className="space-y-1">
                        {analysisReport.detectedProblems.map((prob) => (
                          <div key={prob.id} className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-center justify-between text-[10px] font-mono">
                            <span className="font-semibold">{lang === 'ar' ? prob.titleAr : prob.titleEn}</span>
                            <span className="uppercase font-bold px-1 py-0.2 rounded bg-amber-500/20">{prob.severity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Summary */}
                  <div className="p-2.5 rounded-lg bg-[#050508] border border-white/10 text-[11px] text-slate-300 leading-relaxed italic">
                    "{lang === 'ar' ? analysisReport.summaryAr : analysisReport.summaryEn}"
                  </div>
                </div>
              ) : null}
            </div>

            {/* AI Toolbox Categories & Cards */}
            <div className="space-y-3">
              <h3 className="text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest">Select AI Tool</h3>

              <div className="grid grid-cols-1 gap-2 max-h-[320px] overflow-y-auto pr-1">
                {AI_TOOLS_LIST.map((tool) => {
                  const isRecommended = analysisReport?.recommendedTools?.includes(tool.id);
                  const isSelected = selectedTool?.id === tool.id;

                  return (
                    <div
                      key={tool.id}
                      onClick={() => {
                        setSelectedTool(tool);
                        setToolOptions({});
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                        isSelected
                          ? 'bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border-cyan-500/60 shadow-md'
                          : 'bg-[#0a0a0f] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isSelected ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-white/5 text-cyan-400'}`}>
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-white">
                              {lang === 'ar' ? tool.nameAr : tool.nameEn}
                            </span>
                            {tool.badge && (
                              <span className="text-[8px] font-mono font-black px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                {tool.badge}
                              </span>
                            )}
                            {isRecommended && (
                              <span className="text-[8px] font-mono font-black px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                RECOMMENDED
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                            {lang === 'ar' ? tool.descriptionAr : tool.descriptionEn}
                          </p>
                        </div>
                      </div>

                      <ChevronRight className={`w-3.5 h-3.5 text-slate-500 ${isSelected ? 'text-cyan-400 translate-x-0.5' : ''}`} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Execute Tool Button */}
            {selectedTool && (
              <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-3">
                <h4 className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">{t.toolOptionsTitle}: {selectedTool.nameEn}</h4>

                {/* Render Dynamic Tool Options Schema */}
                {selectedTool.optionsSchema?.map((opt) => (
                  <div key={opt.id} className="space-y-1 text-xs">
                    <label className="text-slate-300 font-semibold text-[11px]">{lang === 'ar' ? opt.labelAr : opt.labelEn}</label>
                    {opt.type === 'select' && (
                      <select
                        value={toolOptions[opt.id] || opt.defaultValue}
                        onChange={(e) => setToolOptions({ ...toolOptions, [opt.id]: e.target.value })}
                        className="w-full bg-[#050508] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                      >
                        {opt.choices?.map((c) => (
                          <option key={c.value} value={c.value}>
                            {lang === 'ar' ? c.labelAr : c.labelEn}
                          </option>
                        ))}
                      </select>
                    )}
                    {opt.type === 'slider' && (
                      <div className="flex items-center gap-3">
                        <input
                          type="range"
                          min={opt.min}
                          max={opt.max}
                          value={toolOptions[opt.id] ?? opt.defaultValue}
                          onChange={(e) => setToolOptions({ ...toolOptions, [opt.id]: Number(e.target.value) })}
                          className="w-full accent-cyan-500"
                        />
                        <span className="text-cyan-400 font-mono font-bold text-xs">{toolOptions[opt.id] ?? opt.defaultValue}</span>
                      </div>
                    )}
                  </div>
                ))}

                <button
                  onClick={handleExecuteTool}
                  disabled={isProcessingTool}
                  className="w-full py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
                >
                  {isProcessingTool ? (
                    <div className="flex items-center gap-2 font-mono">
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>{t.processingAI}</span>
                    </div>
                  ) : (
                    <>
                      <Wand2 className="w-3.5 h-3.5" />
                      <span>{t.runToolBtn}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* RIGHT CANVAS & EDITOR (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* View Selector Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0a0a0f] p-2 rounded-xl border border-white/10">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setViewMode('split')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    viewMode === 'split' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.viewSplitSlider}
                </button>

                <button
                  onClick={() => setViewMode('processed')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    viewMode === 'processed' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.viewSingle}
                </button>

                <button
                  onClick={() => setViewMode('original')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    viewMode === 'original' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.viewOriginal}
                </button>
              </div>

              {/* Rotate & Flip Tools */}
              <div className="flex items-center gap-1 text-slate-300">
                <button
                  onClick={() => setAdjustments({ ...adjustments, rotation: (adjustments.rotation - 90) % 360 })}
                  className="p-1.5 rounded-lg bg-[#050508] hover:bg-white/5 border border-white/10"
                  title={t.rotateLeft}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setAdjustments({ ...adjustments, rotation: (adjustments.rotation + 90) % 360 })}
                  className="p-1.5 rounded-lg bg-[#050508] hover:bg-white/5 border border-white/10"
                  title={t.rotateRight}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setAdjustments({ ...adjustments, flipH: !adjustments.flipH })}
                  className="p-1.5 rounded-lg bg-[#050508] hover:bg-white/5 border border-white/10"
                  title={t.flipHorizontal}
                >
                  <FlipHorizontal className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* MAIN IMAGE CANVAS STAGE */}
            <div className="relative w-full h-[450px] sm:h-[550px] bg-[#050508] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex items-center justify-center select-none">
              
              {/* Processed Single View */}
              {viewMode === 'processed' && processedImageUrl && (
                <img
                  src={processedImageUrl}
                  alt="Processed Output"
                  className="max-w-full max-h-full object-contain transition-all"
                  style={{
                    filter: `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturation}%) blur(${adjustments.blur}px)`,
                    transform: `rotate(${adjustments.rotation}deg) scaleX(${adjustments.flipH ? -1 : 1})`,
                  }}
                  referrerPolicy="no-referrer"
                />
              )}

              {/* Original Single View */}
              {viewMode === 'original' && originalImageUrl && (
                <img
                  src={originalImageUrl}
                  alt="Original Image"
                  className="max-w-full max-h-full object-contain"
                  style={{
                    transform: `rotate(${adjustments.rotation}deg) scaleX(${adjustments.flipH ? -1 : 1})`,
                  }}
                  referrerPolicy="no-referrer"
                />
              )}

              {/* Split Comparison Slider View */}
              {viewMode === 'split' && processedImageUrl && originalImageUrl && (
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={processedImageUrl}
                    alt="AI Restored Result"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                      filter: `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturation}%) blur(${adjustments.blur}px)`,
                      transform: `rotate(${adjustments.rotation}deg) scaleX(${adjustments.flipH ? -1 : 1})`,
                    }}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-emerald-500/90 text-slate-950 font-mono font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded shadow-lg">
                    Processed Result
                  </div>

                  <div
                    className="absolute top-0 left-0 bottom-0 overflow-hidden border-r-2 border-cyan-400 shadow-2xl"
                    style={{ width: `${splitPos}%` }}
                  >
                    <img
                      src={originalImageUrl}
                      alt="Original Image"
                      className="absolute top-0 left-0 w-full max-w-none h-full object-cover"
                      style={{
                        width: '100%',
                        height: '100%',
                        transform: `rotate(${adjustments.rotation}deg) scaleX(${adjustments.flipH ? -1 : 1})`,
                      }}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-[#0a0a0f]/90 text-slate-300 font-mono font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border border-white/10">
                      Original
                    </div>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={splitPos}
                    onChange={(e) => setSplitPos(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 z-20 pointer-events-none flex items-center justify-center"
                    style={{ left: `${splitPos}%` }}
                  >
                    <div className="w-7 h-7 rounded-full bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center shadow-lg">
                      ↔
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* COLOR & CONTRAST ADJUSTMENTS SLIDERS */}
            <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.adjustmentsTitle}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <div className="flex justify-between text-slate-400 mb-1 text-[11px]">
                    <span>{t.adjBrightness}</span>
                    <span className="text-cyan-400 font-mono">{adjustments.brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={adjustments.brightness}
                    onChange={(e) => setAdjustments({ ...adjustments, brightness: Number(e.target.value) })}
                    className="w-full accent-cyan-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1 text-[11px]">
                    <span>{t.adjContrast}</span>
                    <span className="text-cyan-400 font-mono">{adjustments.contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={adjustments.contrast}
                    onChange={(e) => setAdjustments({ ...adjustments, contrast: Number(e.target.value) })}
                    className="w-full accent-cyan-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1 text-[11px]">
                    <span>{t.adjSaturation}</span>
                    <span className="text-cyan-400 font-mono">{adjustments.saturation}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={adjustments.saturation}
                    onChange={(e) => setAdjustments({ ...adjustments, saturation: Number(e.target.value) })}
                    className="w-full accent-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* PRO EXPORT HUB */}
            <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Download className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.exportTitle}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1 text-[11px]">{t.exportFormat}</label>
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value as any)}
                    className="w-full bg-[#050508] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                  >
                    <option value="png">PNG (Lossless Alpha)</option>
                    <option value="webp">WEBP (Optimized Web)</option>
                    <option value="jpeg">JPG (High Quality)</option>
                    <option value="pdf">PDF Document</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1 text-[11px]">{t.exportDpi}</label>
                  <select
                    value={exportDpi}
                    onChange={(e) => setExportDpi(Number(e.target.value))}
                    className="w-full bg-[#050508] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                  >
                    <option value={72}>72 DPI (Screen & Web)</option>
                    <option value={150}>150 DPI (Standard Print)</option>
                    <option value={300}>300 DPI (Ultra Fine Print)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1 text-[11px]">{t.exportQuality}</label>
                  <div className="flex items-center gap-2.5 pt-1">
                    <input
                      type="range"
                      min="50"
                      max="100"
                      value={exportQuality}
                      onChange={(e) => setExportQuality(Number(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                    <span className="text-emerald-400 font-mono font-bold text-xs">{exportQuality}%</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={includeWatermark}
                    onChange={(e) => setIncludeWatermark(e.target.checked)}
                    className="rounded border-slate-700 bg-[#050508] text-cyan-500 focus:ring-0"
                  />
                  <span className="text-[11px]">{t.watermarkToggle}</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSaveToProjects}
                    className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-bold text-xs flex items-center gap-1.5 transition-all"
                  >
                    <Save className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{t.saveToProjects}</span>
                  </button>

                  <button
                    onClick={handleDownload}
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5 font-mono"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t.downloadBtn}</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}
    </div>
  );
};
