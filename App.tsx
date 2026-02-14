
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Settings as SettingsIcon, 
  RotateCcw, 
  ChevronDown, 
  Sparkles, 
  Info, 
  Volume2, 
  VolumeX,
  Vibrate,
  Palette
} from 'lucide-react';
import { Dhikr, AppSettings } from './types';
import { getSpiritualInsight } from './services/geminiService';

const DEFAULT_DHIKRS: Dhikr[] = [
  { id: '1', text: 'سُبْحَانَ اللَّهِ', count: 0 },
  { id: '2', text: 'الْحَمْدُ لِلَّهِ', count: 0 },
  { id: '3', text: 'لَا إِلَهَ إِلَّا اللَّهُ', count: 0 },
  { id: '4', text: 'اللَّهُ أَكْبَرُ', count: 0 },
  { id: '5', text: 'أَسْتَغْفِرُ اللَّهَ', count: 0 },
  { id: '6', text: 'اللهم صل وسلم على نبينا محمد', count: 0 },
];

const COLORS = [
  { name: 'Gold', value: '#fbbf24' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Sky', value: '#0ea5e9' },
];

const App: React.FC = () => {
  const [currentDhikrIndex, setCurrentDhikrIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [insight, setInsight] = useState<string>('');
  const [isInsightLoading, setIsInsightLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showInsights, setShowInsights] = useState(false);
  
  const [settings, setSettings] = useState<AppSettings>({
    beadColor: COLORS[0].value,
    targetCount: 33,
    hapticEnabled: true,
    soundEnabled: true,
  });

  const currentDhikr = DEFAULT_DHIKRS[currentDhikrIndex];

  // Animation states
  const [isBeadAnimating, setIsBeadAnimating] = useState(false);

  const increment = useCallback(() => {
    setCount(prev => prev + 1);
    setSessionTotal(prev => prev + 1);
    setIsBeadAnimating(true);
    
    // Simulate haptic feedback
    if (settings.hapticEnabled && 'vibrate' in navigator) {
      navigator.vibrate(20);
    }

    // Reset animation
    setTimeout(() => setIsBeadAnimating(false), 150);
  }, [settings.hapticEnabled]);

  const resetCount = () => {
    setCount(0);
  };

  const nextDhikr = () => {
    setCurrentDhikrIndex((prev) => (prev + 1) % DEFAULT_DHIKRS.length);
    setCount(0);
    setInsight('');
  };

  const fetchInsight = async () => {
    if (insight) return;
    setIsInsightLoading(true);
    const result = await getSpiritualInsight(currentDhikr.text);
    setInsight(result);
    setIsInsightLoading(false);
    setShowInsights(true);
  };

  useEffect(() => {
    // Check for goal completion
    if (count > 0 && count % settings.targetCount === 0) {
      if (settings.hapticEnabled && 'vibrate' in navigator) {
        navigator.vibrate([100, 50, 100]);
      }
    }
  }, [count, settings.targetCount, settings.hapticEnabled]);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center p-4 select-none overflow-hidden">
      {/* Header */}
      <header className="w-full max-w-md flex justify-between items-center py-6 px-2">
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className="p-3 bg-slate-900 rounded-2xl hover:bg-slate-800 transition-all border border-slate-800"
        >
          <SettingsIcon className="w-6 h-6 text-slate-400" />
        </button>
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-amber-200 to-yellow-500 bg-clip-text text-transparent font-amiri">السبحة الإلكترونية</h1>
          <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Digital Tasbih</p>
        </div>
        <button 
          onClick={fetchInsight}
          className="p-3 bg-slate-900 rounded-2xl hover:bg-slate-800 transition-all border border-slate-800"
        >
          <Sparkles className={`w-6 h-6 ${insight ? 'text-amber-400' : 'text-slate-400'}`} />
        </button>
      </header>

      {/* Main Counter Area */}
      <main className="flex-1 w-full max-w-md flex flex-col items-center justify-center space-y-8">
        
        {/* Active Dhikr Display */}
        <div className="text-center space-y-2 animate-in fade-in slide-in-from-top-4 duration-700">
          <button 
            onClick={nextDhikr}
            className="group flex items-center gap-2 mx-auto px-4 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <span className="text-sm">تغيير الذكر</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
          <div className="h-20 flex items-center justify-center">
            <h2 className="text-4xl md:text-5xl font-amiri font-bold text-center leading-relaxed">
              {currentDhikr.text}
            </h2>
          </div>
        </div>

        {/* The Digital Bead Ring */}
        <div className="relative group">
          {/* Outer glow */}
          <div 
            className="absolute inset-0 rounded-full blur-3xl opacity-20 transition-all duration-500" 
            style={{ backgroundColor: settings.beadColor }}
          />
          
          {/* Main Visual Bead */}
          <button
            onClick={increment}
            className={`
              relative w-64 h-64 md:w-80 md:h-80 rounded-full flex flex-col items-center justify-center
              bg-slate-900 border-[12px] shadow-2xl transition-all duration-150 active:scale-95
              ${isBeadAnimating ? 'border-amber-500 scale-105 shadow-amber-500/20' : 'border-slate-800'}
            `}
            style={{ 
              borderColor: isBeadAnimating ? settings.beadColor : undefined,
              boxShadow: isBeadAnimating ? `0 0 40px ${settings.beadColor}44` : undefined
            }}
          >
            <span className="text-xs text-slate-500 font-medium mb-1 tracking-widest">COUNT</span>
            <span className="text-7xl md:text-8xl font-bold font-mono text-white tabular-nums">
              {count}
            </span>
            <div className="mt-4 flex items-center gap-2 text-slate-500">
              <span className="text-sm font-medium">{count % settings.targetCount} / {settings.targetCount}</span>
            </div>
          </button>

          {/* Mini Reset Button */}
          <button 
            onClick={resetCount}
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 p-4 bg-slate-800 rounded-full border border-slate-700 hover:bg-slate-700 hover:scale-110 transition-all active:rotate-180"
          >
            <RotateCcw className="w-5 h-5 text-slate-300" />
          </button>
        </div>

        {/* Progress Dots */}
        <div className="flex gap-2 py-4">
          {[...Array(Math.min(settings.targetCount, 11))].map((_, i) => (
            <div 
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                (count % settings.targetCount) > (i * (settings.targetCount / 11)) 
                ? 'w-6 opacity-100' 
                : 'w-2 opacity-30'
              }`}
              style={{ backgroundColor: settings.beadColor }}
            />
          ))}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="w-full max-w-md py-6 px-4 flex justify-between items-center text-slate-500 text-sm border-t border-slate-900/50">
        <div className="flex flex-col">
          <span className="text-xs uppercase tracking-wider">Session Total</span>
          <span className="font-mono text-slate-300">{sessionTotal}</span>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1">
            <Info className="w-4 h-4" />
            <span className="text-xs">اضغط للعد</span>
          </div>
        </div>
      </footer>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 w-full max-w-xs rounded-3xl p-6 border border-slate-800 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <SettingsIcon className="w-5 h-5" />
              الإعدادات
            </h3>
            
            <div className="space-y-6">
              {/* Target Count */}
              <div className="space-y-2">
                <label className="text-sm text-slate-400">الهدف (عدد الخرزات)</label>
                <div className="flex gap-2">
                  {[33, 99, 100].map(val => (
                    <button
                      key={val}
                      onClick={() => setSettings(s => ({...s, targetCount: val}))}
                      className={`flex-1 py-2 rounded-xl border transition-all ${
                        settings.targetCount === val ? 'bg-amber-500 border-amber-500 text-black font-bold' : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="space-y-2">
                <label className="text-sm text-slate-400 flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  لون السبحة
                </label>
                <div className="flex justify-between px-1">
                  {COLORS.map(c => (
                    <button
                      key={c.value}
                      onClick={() => setSettings(s => ({...s, beadColor: c.value}))}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        settings.beadColor === c.value ? 'scale-125 border-white' : 'border-transparent opacity-60'
                      }`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Vibrate className="w-5 h-5 text-slate-400" />
                    <span className="text-sm">الاهتزاز</span>
                  </div>
                  <button 
                    onClick={() => setSettings(s => ({...s, hapticEnabled: !s.hapticEnabled}))}
                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.hapticEnabled ? 'bg-amber-500' : 'bg-slate-800'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.hapticEnabled ? 'right-1' : 'right-7'}`} />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {settings.soundEnabled ? <Volume2 className="w-5 h-5 text-slate-400" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
                    <span className="text-sm">تنبيه الوصول للهدف</span>
                  </div>
                  <button 
                    onClick={() => setSettings(s => ({...s, soundEnabled: !s.soundEnabled}))}
                    className={`w-12 h-6 rounded-full transition-colors relative ${settings.soundEnabled ? 'bg-amber-500' : 'bg-slate-800'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.soundEnabled ? 'right-1' : 'right-7'}`} />
                  </button>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowSettings(false)}
              className="w-full mt-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-2xl transition-colors font-bold"
            >
              تم
            </button>
          </div>
        </div>
      )}

      {/* AI Insights Modal */}
      {showInsights && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 w-full max-w-sm rounded-3xl p-8 border border-slate-800 shadow-2xl animate-in slide-in-from-bottom-8 duration-300">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-amber-500/10 rounded-full">
                <Sparkles className="w-8 h-8 text-amber-500" />
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-center mb-4 font-amiri text-amber-100">فائدة الذكر</h3>
            
            <div className="min-h-[100px] flex items-center justify-center text-center">
              {isInsightLoading ? (
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              ) : (
                <p className="text-slate-300 leading-relaxed font-amiri text-lg italic">
                  &quot;{insight}&quot;
                </p>
              )}
            </div>

            <button 
              onClick={() => setShowInsights(false)}
              className="w-full mt-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-2xl transition-all shadow-lg shadow-amber-500/20"
            >
              شكراً
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
