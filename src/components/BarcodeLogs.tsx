import React, { useState, useRef } from "react";
import { BARCODE_CATALOG } from "../data";
import { BarcodeEquipment, EquipmentLog } from "../types";
import { Camera, QrCode, ClipboardList, PenTool, Flame, CheckCircle, Search, ShieldAlert, Award } from "lucide-react";
import { Language } from "../translations";

interface BarcodeLogsProps {
  onAddPoints: (pts: number) => void;
  onUnlockMilestone: (id: string) => void;
  language?: Language;
}

export default function BarcodeLogs({ onAddPoints, onUnlockMilestone, language = "en" }: BarcodeLogsProps) {
  const [copiedCode, setCopiedCode] = useState("");
  const [scannedEquipment, setScannedEquipment] = useState<BarcodeEquipment | null>(null);

  // Optical scanning state
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Logging values
  const [duration, setDuration] = useState(25);
  const [setsCompleted, setSetsCompleted] = useState(4);
  const [logs, setLogs] = useState<EquipmentLog[]>([
    { id: "e1", timestamp: "2026-06-12 14:15", equipmentCode: "EQ-SQ-101", equipmentName: "Barbell Power Cage / Squat Rack", durationMinutes: 30, setsCompleted: 5 }
  ]);

  const [scanMessage, setScanMessage] = useState<string | null>(null);
  const scannerIntervalRef = useRef<any>(null);

  const triggerScanBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(1000, audioCtx.currentTime); // standard scan beep
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
      console.warn("Scan sound blocked by client browser.", e);
    }
  };

  const handleManualCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item = BARCODE_CATALOG.find(b => b.code.toUpperCase() === copiedCode.trim().toUpperCase());
    if (item) {
      setScannedEquipment(item);
      setScanMessage(null);
      triggerScanBeep();
    } else {
      setScanMessage("Unrecognized Barcode. Please insert a valid code from the instructions catalog.");
      setScannedEquipment(null);
    }
  };

  const startAutoScan = (mockCode: string) => {
    if (scanning) return;
    setScanning(true);
    setScanProgress(0);
    setScannedEquipment(null);
    setScanMessage(null);

    let progress = 0;
    scannerIntervalRef.current = setInterval(() => {
      progress += 20;
      setScanProgress(progress);
      if (progress >= 100) {
        clearInterval(scannerIntervalRef.current);
        setScanning(false);
        const item = BARCODE_CATALOG.find(b => b.code === mockCode);
        if (item) {
          setScannedEquipment(item);
          triggerScanBeep();
          onUnlockMilestone("m1"); // Rookie grip unlock on scan
        }
      }
    }, 300);
  };

  const saveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scannedEquipment) return;

    const newLog: EquipmentLog = {
      id: "l-" + Date.now(),
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
      equipmentCode: scannedEquipment.code,
      equipmentName: scannedEquipment.name,
      durationMinutes: duration,
      setsCompleted: setsCompleted
    };

    setLogs(prev => [newLog, ...prev]);
    onAddPoints(80); // Log completion awards 80 road pts
    setScanMessage(`Successful Equipment Log! Stored under records (+80 road points)`);
    // Reset scanned view
    setScannedEquipment(null);
  };

  return (
    <div id="barcode-logs-sect" className="space-y-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left scanning terminal */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <h3 className="font-black text-white text-base uppercase tracking-wider mb-2">Barcode Terminal</h3>
            <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
              Locate Barcode labels printed on physical machinery frames. Scan optically or select from catalog.
            </p>

            {/* Simulated camera viewport */}
            <div className="relative rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 aspect-video flex flex-col justify-between p-4 shadow-inner">
              <div className="absolute inset-0 bg-radial-gradient opacity-40"></div>
              
              <div className="flex justify-between items-start z-10">
                <span className="bg-zinc-900/90 text-lime-400 border border-zinc-800 font-mono text-[9px] px-2.5 py-1 rounded flex items-center gap-1 uppercase tracking-wider">
                  <Camera className="w-3" /> LIVE OPTICAL RADAR
                </span>
                <span className="text-[10px] text-zinc-500 font-mono font-bold">1.0x ZOOM</span>
              </div>

              {scanning ? (
                <div className="my-auto text-center space-y-3 z-10 animate-pulse">
                  <div className="w-12 h-12 border-2 border-lime-400 border-dashed rounded-lg animate-spin mx-auto"></div>
                  <div className="text-xs font-mono text-lime-400 font-black uppercase tracking-wider">
                    Analyzing Matrix: {scanProgress}%
                  </div>
                  <div className="max-w-[70%] bg-zinc-800 rounded-full h-1.5 mx-auto overflow-hidden">
                    <div className="bg-lime-400 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
                  </div>
                </div>
              ) : (
                <div className="my-auto text-center space-y-2 z-10">
                  <div className="w-16 h-10 border-2 border-zinc-700 border-dashed mx-auto flex items-center justify-center rounded">
                    <QrCode className="w-6 h-6 text-zinc-500 animate-pulse" />
                  </div>
                  <span className="text-[10px] text-zinc-400 block font-mono uppercase tracking-wide">Position QR inside bracket</span>
                </div>
              )}

              <div className="flex justify-between items-center z-10">
                <span className="text-[9px] text-zinc-600 font-mono">ISO 800</span>
                <span className="text-[9px] text-zinc-600 font-mono animate-pulse">LOCK ACTIVE</span>
              </div>
              
              {/* Scan target focus brackets */}
              <div className="absolute inset-x-6 inset-y-6 border border-lime-400/20 pointer-events-none rounded">
                <div className="absolute h-4 w-4 border-l-2 border-t-2 border-lime-400 top-0 left-0 shadow-[0_0_8px_rgba(163,230,53,0.8)]"></div>
                <div className="absolute h-4 w-4 border-r-2 border-t-2 border-lime-400 top-0 right-0 shadow-[0_0_8px_rgba(163,230,53,0.8)]"></div>
                <div className="absolute h-4 w-4 border-l-2 border-b-2 border-lime-400 bottom-0 left-0 shadow-[0_0_8px_rgba(163,230,53,0.8)]"></div>
                <div className="absolute h-4 w-4 border-r-2 border-b-2 border-lime-400 bottom-0 right-0 shadow-[0_0_8px_rgba(163,230,53,0.8)]"></div>
              </div>
            </div>

            {/* Quick Demo catalog list */}
            <div className="mt-6 space-y-3">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block">Available Machineries</span>
              <div className="grid grid-cols-1 gap-2">
                {BARCODE_CATALOG.map(b => (
                  <button
                    key={b.code}
                    onClick={() => startAutoScan(b.code)}
                    disabled={scanning}
                    className="text-left bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 p-3 text-xs rounded-xl flex justify-between items-center transition cursor-pointer"
                  >
                    <div>
                      <p className="font-black text-zinc-200 uppercase tracking-tight">{b.name}</p>
                      <p className="text-[10px] text-lime-400 font-mono mt-0.5">{b.code}</p>
                    </div>
                    <QrCode className="w-4 h-4 text-zinc-500 flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-800 pt-5">
              <form onSubmit={handleManualCodeSubmit} className="space-y-2">
                <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-wider">Manual Frame Unlock Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="EQ-SQ-101"
                    value={copiedCode}
                    onChange={(e) => setCopiedCode(e.target.value)}
                    className="flex-1 bg-zinc-950 border border-zinc-800 focus:border-lime-400/50 rounded-xl px-4 py-2.5 text-xs font-mono font-bold text-lime-400 outline-none transition"
                  />
                  <button 
                    type="submit"
                    className="bg-lime-404 bg-lime-400 hover:bg-lime-500 text-black text-xs font-black uppercase tracking-wider py-2.5 px-4 rounded-xl transition cursor-pointer"
                  >
                    Unlock
                  </button>
                </div>
              </form>
            </div>

            {scanMessage && (
              <div className="mt-4 p-4 bg-lime-400/10 border border-lime-404 border-lime-400/30 text-lime-400 rounded-xl text-xs flex items-center gap-2 font-bold uppercase tracking-tight">
                <CheckCircle className="w-4 h-4 text-lime-400 shrink-0" />
                <span>{scanMessage}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Details or logs screen */}
        <div className="lg:col-span-2 space-y-6">
          
          {scannedEquipment ? (
            <div id="equipment-details" className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6.5 shadow-xl space-y-6 animate-fadeIn">
              <div className="flex flex-col md:flex-row md:items-start justify-between border-b border-zinc-800 pb-4 gap-2">
                <div>
                  <span className="text-[10px] font-mono font-black text-black bg-lime-400 px-3 py-1 rounded-full uppercase tracking-wider">
                    {scannedEquipment.category}
                  </span>
                  <h3 className="text-2xl font-black text-white uppercase italic tracking-tight mt-3">{scannedEquipment.name}</h3>
                  <p className="text-xs text-zinc-400 mt-1">Barcode Reference: <span className="font-mono font-black text-lime-400">{scannedEquipment.code}</span></p>
                </div>
                <div className="text-left md:text-right mt-1">
                  <span className="text-[10px] text-zinc-500 block uppercase font-black tracking-widest">Muscle Targets</span>
                  <span className="font-black text-lime-450 text-base text-lime-400 uppercase tracking-tight block mt-1">{scannedEquipment.primaryTarget}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-[10px] uppercase font-black text-zinc-500 tracking-widest">Proper Mechanical Execution</h4>
                    <p className="text-xs text-zinc-300 mt-2.5 leading-relaxed">{scannedEquipment.properForm}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-black text-zinc-500 tracking-widest">Coaching Form Secrets</h4>
                    <p className="text-xs text-zinc-300 mt-2.5 leading-relaxed">{scannedEquipment.tips}</p>
                  </div>
                </div>

                {/* Form to log this scanned machinery usage */}
                <form onSubmit={saveLog} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-4">
                  <h4 className="text-[10px] uppercase font-black text-zinc-500 tracking-widest">Document Equipment Session</h4>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[9px] uppercase font-black text-zinc-400 tracking-widest mb-1.5">Minutes Active</label>
                      <input
                        type="number"
                        value={duration}
                        onChange={(e) => setDuration(parseInt(e.target.value) || 0)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-mono font-bold text-center text-zinc-150 outline-none text-zinc-100"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase font-black text-zinc-400 tracking-widest mb-1.5">Sets Finished</label>
                      <input
                        type="number"
                        value={setsCompleted}
                        onChange={(e) => setSetsCompleted(parseInt(e.target.value) || 0)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-mono font-bold text-center text-zinc-150 outline-none text-zinc-100"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-rose-900/40 bg-rose-950/20 p-3 flex gap-2.5 text-[11px] text-rose-300 leading-normal">
                    <ShieldAlert className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span><strong>Apex Safety Warning:</strong> {scannedEquipment.caution}</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-lime-400 hover:bg-lime-500 text-black font-black text-xs uppercase tracking-widest py-3 rounded-xl transition cursor-pointer shadow-md"
                  >
                    Commit Gym Progress Log
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="bg-zinc-900 border border-zinc-805 rounded-3xl p-10 text-center text-zinc-400 select-none shadow-xl flex flex-col items-center justify-center aspect-video max-h-[350px]">
              <QrCode className="w-16 h-16 text-zinc-700 stroke-1 mb-4" />
              <p className="text-xl font-black text-white uppercase tracking-tighter italic">Terminal Ready</p>
              <p className="text-xs text-zinc-400 max-w-sm mt-2 leading-relaxed">
                Optically scan a barcoded machine from the left directory to preview setup configuration parameters and record set durations securely.
              </p>
            </div>
          )}

          {/* Activity Log archives */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="font-black text-white text-xs uppercase tracking-widest flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-lime-400" /> Historic Equipment Logs
            </h3>
            <div className="space-y-3">
              {logs.map((log) => (
                <div key={log.id} className="border border-zinc-800 hover:border-zinc-700 rounded-2xl p-4.5 bg-zinc-950 flex justify-between items-center transition duration-150">
                  <div>
                    <h5 className="text-sm font-black text-zinc-100 uppercase tracking-tight">{log.equipmentName}</h5>
                    <p className="text-[10px] text-zinc-500 font-mono mt-1">Scanned Code: {log.equipmentCode}  |  Logged at: {log.timestamp}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="bg-zinc-900 text-lime-400 text-[10px] font-mono font-black px-3 py-1.5 rounded-lg border border-zinc-800">
                      {log.setsCompleted} SETS ({log.durationMinutes}M)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
