import React, { useState, useRef, useEffect } from 'react';
import { Video, Upload, Loader2, AlertCircle, Key } from 'lucide-react';
import { generateVideoWithVeo } from '../services/geminiService';

export const AIVideoGenerator: React.FC = () => {
  const [apiKeyReady, setApiKeyReady] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio && aistudio.hasSelectedApiKey) {
      const hasKey = await aistudio.hasSelectedApiKey();
      setApiKeyReady(hasKey);
    } else {
      // Fallback or assumption for environments where helper isn't injected yet but might be later
      console.warn("AI Studio helpers not detected.");
    }
  };

  const handleSelectKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio && aistudio.openSelectKey) {
      await aistudio.openSelectKey();
      // Assume success as per instructions to avoid race condition
      setApiKeyReady(true);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedVideo(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);
    try {
      const base64Data = selectedImage.split(',')[1];

      const videoUrl = await generateVideoWithVeo({
        base64Image: base64Data,
        prompt: prompt || undefined,
        aspectRatio: aspectRatio,
      });

      setGeneratedVideo(videoUrl);
    } catch (err: any) {
      console.error(err);
      // Handle "Requested entity was not found" specifically
      if (err.message && err.message.includes("Requested entity was not found")) {
        setApiKeyReady(false);
        setError("فشل التحقق من مفتاح API. يرجى اختيار المفتاح مرة أخرى.");
      } else {
        setError("فشل إنشاء الفيديو. قد يستغرق الأمر بضع دقائق أو الخدمة مشغولة.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (!apiKeyReady) {
    return (
      <div className="max-w-2xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-xl border border-stone-100 text-center font-arabic">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Key className="w-8 h-8 text-amber-700" />
        </div>
        <h2 className="text-2xl font-bold text-stone-900 mb-4">الإعداد مطلوب</h2>
        <p className="text-stone-600 mb-8">
          لاستخدام ميزات توليد الفيديو Veo، يجب اختيار مفتاح API مدفوع من Google Cloud Project.
        </p>
        <div className="space-y-4">
            <button
              onClick={handleSelectKey}
              className="px-8 py-3 bg-stone-900 text-white rounded-lg font-semibold hover:bg-stone-800 transition-colors"
            >
              اختيار مفتاح API
            </button>
            <p className="text-sm text-stone-500">
                <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-amber-600">
                    معرفة المزيد عن الفوترة
                </a>
            </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 font-arabic">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-100">
        <div className="p-8 border-b border-stone-100 bg-indigo-50">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Video className="w-6 h-6 text-indigo-700" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-stone-900">صانع الفيديو (Veo)</h2>
              <p className="text-stone-600">حرك صور قهوتك باستخدام تقنيات Veo AI.</p>
            </div>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Configuration Column */}
          <div className="lg:col-span-5 space-y-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative h-48 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors ${
                selectedImage ? 'border-indigo-300 bg-indigo-50' : 'border-stone-300 hover:border-indigo-400 hover:bg-stone-50'
              }`}
            >
              {selectedImage ? (
                <img src={selectedImage} alt="Source" className="w-full h-full object-contain rounded-lg p-2" />
              ) : (
                <div className="text-center p-4">
                  <Upload className="w-10 h-10 text-stone-400 mx-auto mb-2" />
                  <p className="text-stone-500 font-medium">رفع الصورة الأصلية</p>
                </div>
              )}
              <input 
                ref={fileInputRef}
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange} 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">
                وصف الحركة (اختياري)
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: حركة بطيئة سينمائية للبخار المتصاعد من الكوب..."
                className="w-full h-24 px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">أبعاد الفيديو</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setAspectRatio('16:9')}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium ${
                    aspectRatio === '16:9' 
                      ? 'bg-indigo-600 text-white border-indigo-600' 
                      : 'border-stone-300 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  أفقي (16:9)
                </button>
                <button
                  onClick={() => setAspectRatio('9:16')}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium ${
                    aspectRatio === '9:16' 
                      ? 'bg-indigo-600 text-white border-indigo-600' 
                      : 'border-stone-300 text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  عمودي (9:16)
                </button>
              </div>
            </div>

            {error && (
                <div className="p-4 bg-red-50 text-red-700 rounded-lg flex items-start gap-3 text-sm">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={!selectedImage || loading}
              className={`w-full flex items-center justify-center px-6 py-3 rounded-lg text-white font-semibold transition-all ${
                !selectedImage || loading
                  ? 'bg-stone-300 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                  جاري الإنشاء...
                </>
              ) : (
                <>
                  <Video className="w-5 h-5 ml-2" />
                  إنشاء فيديو
                </>
              )}
            </button>
            {loading && <p className="text-xs text-center text-stone-500">قد تستغرق العملية دقيقة أو دقيقتين.</p>}
          </div>

          {/* Preview Column */}
          <div className="lg:col-span-7 bg-stone-900 rounded-xl overflow-hidden flex items-center justify-center min-h-[400px]">
             {generatedVideo ? (
                 <video 
                    src={generatedVideo} 
                    controls 
                    autoPlay 
                    loop 
                    className="max-w-full max-h-[500px]"
                    style={{ aspectRatio: aspectRatio === '16:9' ? '16/9' : '9/16' }}
                 />
             ) : (
                 <div className="text-center text-stone-500">
                     <Video className="w-16 h-16 mx-auto mb-4 opacity-20" />
                     <p>الفيديو المنشأ سيعمل هنا</p>
                 </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};