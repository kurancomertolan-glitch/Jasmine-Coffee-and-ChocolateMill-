import React, { useState, useRef } from 'react';
import { Wand2, Upload, Download, Loader2, Image as ImageIcon } from 'lucide-react';
import { editImageWithGemini } from '../services/geminiService';

export const AIImageEditor: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage || !prompt) return;

    setLoading(true);
    try {
      const base64Data = selectedImage.split(',')[1];
      const mimeType = selectedImage.split(':')[1].split(';')[0];

      const result = await editImageWithGemini({
        base64Image: base64Data,
        mimeType: mimeType,
        prompt: prompt
      });

      setGeneratedImage(result);
    } catch (error) {
      console.error(error);
      alert("فشل إنشاء الصورة. يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 font-arabic">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-100">
        <div className="p-8 border-b border-stone-100 bg-amber-50">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="p-2 bg-amber-100 rounded-lg">
              <Wand2 className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-stone-900">محرر الصور الذكي</h2>
              <p className="text-stone-600">عدل صور قهوتك باستخدام الأوامر النصية.</p>
            </div>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative h-64 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors ${
                selectedImage ? 'border-amber-300 bg-amber-50' : 'border-stone-300 hover:border-amber-400 hover:bg-stone-50'
              }`}
            >
              {selectedImage ? (
                <img src={selectedImage} alt="Original" className="w-full h-full object-contain rounded-lg p-2" />
              ) : (
                <div className="text-center p-4">
                  <Upload className="w-10 h-10 text-stone-400 mx-auto mb-2" />
                  <p className="text-stone-500 font-medium">اضغط لرفع الصورة</p>
                  <p className="text-xs text-stone-400">يدعم JPG, PNG</p>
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
                كيف تريد تغيير هذه الصورة؟
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: 'أضف فلتر عتيق'، 'أضف رسمة قلب على القهوة'..."
                className="w-full h-24 px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!selectedImage || !prompt || loading}
              className={`w-full flex items-center justify-center px-6 py-3 rounded-lg text-white font-semibold transition-all ${
                !selectedImage || !prompt || loading
                  ? 'bg-stone-300 cursor-not-allowed'
                  : 'bg-amber-600 hover:bg-amber-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                  جاري المعالجة...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5 ml-2" />
                  تعديل الصورة
                </>
              )}
            </button>
          </div>

          {/* Result Section */}
          <div className="bg-stone-50 rounded-xl border border-stone-200 flex flex-col">
            <div className="flex-1 flex items-center justify-center p-4 min-h-[300px]">
              {generatedImage ? (
                <img src={generatedImage} alt="Generated" className="max-w-full max-h-[400px] object-contain rounded-lg shadow-md" />
              ) : (
                <div className="text-center text-stone-400">
                  <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p>الصورة المعدلة ستظهر هنا</p>
                </div>
              )}
            </div>
            {generatedImage && (
              <div className="p-4 border-t border-stone-200 bg-white rounded-b-xl">
                <a 
                  href={generatedImage} 
                  download="gahwat-libya-edit.png"
                  className="flex items-center justify-center w-full px-4 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-900 transition-colors"
                >
                  <Download className="w-4 h-4 ml-2" />
                  تحميل الصورة
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};