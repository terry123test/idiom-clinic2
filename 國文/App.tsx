
import React, { useState, useCallback } from 'react';
import { getRoast } from './services/geminiService';
import { RoastResponse, TeacherState } from './types';

const App: React.FC = () => {
  const [idiom, setIdiom] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [teacherStatus, setTeacherStatus] = useState<TeacherState>({
    status: 'idle',
    message: '還不快把成語交上來？'
  });

  const handleRoast = async () => {
    if (!idiom.trim()) {
      setTeacherStatus({ status: 'angry', message: '連字都不會打，你是哪間國小畢業的？' });
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setTeacherStatus({ status: 'grading', message: '老師正在批改你的無知...' });

    try {
      const roast = await getRoast(idiom);
      setResult(roast);
      setTeacherStatus({ status: 'success', message: '哼，拿去好好反省吧。' });
    } catch (err: any) {
      setError(err.message);
      setTeacherStatus({ status: 'angry', message: '老師被你的程度氣到心臟病發。' });
    } finally {
      setLoading(false);
    }
  };

  const statusColors = {
    idle: 'bg-blue-100 border-blue-400 text-blue-800',
    grading: 'bg-yellow-100 border-yellow-400 text-yellow-800',
    angry: 'bg-red-100 border-red-400 text-red-800',
    success: 'bg-green-100 border-green-400 text-green-800',
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <div className="absolute top-10 left-10 rotate-12 text-9xl font-black">國</div>
        <div className="absolute bottom-10 right-10 -rotate-12 text-9xl font-black">文</div>
      </div>

      <div className="max-w-2xl w-full bg-white shadow-2xl rounded-sm overflow-hidden border-8 border-double border-red-900 flex flex-col relative z-10">
        {/* Header */}
        <div className="bg-red-900 text-white p-6 text-center border-b-4 border-yellow-600">
          <h1 className="text-3xl md:text-4xl font-black tracking-widest mb-2">
            <i className="fas fa-pen-nib mr-3"></i>成語急診室
          </h1>
          <p className="text-sm md:text-base opacity-80 italic font-light">
            「朽木不可雕也，糞土之牆不可杇也。」
          </p>
        </div>

        <div className="p-6 space-y-8 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]">
          {/* Teacher Persona Area */}
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-4 border-red-900 overflow-hidden bg-gray-200 flex-shrink-0 flex items-center justify-center text-4xl shadow-inner">
               <i className={`fas ${teacherStatus.status === 'angry' ? 'fa-face-angry' : teacherStatus.status === 'grading' ? 'fa-spinner fa-spin' : 'fa-face-rolling-eyes'} text-red-900`}></i>
            </div>
            <div className={`flex-1 p-3 rounded border-l-4 shadow-sm ${statusColors[teacherStatus.status]}`}>
              <p className="font-bold text-lg leading-relaxed">{teacherStatus.message}</p>
            </div>
          </div>

          {/* Input Section */}
          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={idiom}
                onChange={(e) => setIdiom(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRoast()}
                placeholder="輸入成語（例如：拋磚引玉）"
                disabled={loading}
                className="w-full px-4 py-4 text-xl border-b-4 border-gray-300 focus:border-red-900 outline-none transition-all placeholder:text-gray-300 font-bold bg-transparent"
              />
              <button
                onClick={handleRoast}
                disabled={loading}
                className="absolute right-0 bottom-2 bg-red-900 text-white px-6 py-2 rounded-sm hover:bg-red-800 disabled:bg-gray-400 transition-colors font-black text-lg shadow-md"
              >
                {loading ? <i className="fas fa-circle-notch fa-spin"></i> : '請教老師'}
              </button>
            </div>
          </div>

          {/* Result Display */}
          {(result || error) && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="relative p-6 border-2 border-red-900 bg-red-50 rounded-sm">
                <div className="absolute -top-4 left-6 bg-red-900 text-white px-3 py-1 text-sm font-bold uppercase tracking-widest">
                  紅筆批註
                </div>
                {error ? (
                  <div className="text-red-600 font-bold text-center py-4">
                    <i className="fas fa-exclamation-triangle mr-2"></i>{error}
                  </div>
                ) : (
                  <div className="whitespace-pre-wrap text-xl leading-relaxed text-gray-800 font-medium font-serif">
                    {result}
                  </div>
                )}
                {result && !error && (
                  <div className="mt-4 pt-4 border-t border-red-200 flex justify-end">
                    <button 
                      onClick={() => {
                        const text = `成語：${idiom}\n${result}`;
                        navigator.clipboard.writeText(text);
                        alert('已複製到剪貼簿，去氣你的朋友吧！');
                      }}
                      className="text-red-900 hover:text-red-700 text-sm font-bold flex items-center space-x-1"
                    >
                      <i className="fas fa-copy"></i>
                      <span>複製語錄</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-100 p-4 text-center text-xs text-gray-400 border-t border-gray-200">
          此老師極度危險，請小心服用。 &copy; {new Date().getFullYear()} 毒舌國文老師
        </div>
      </div>
      
      {/* Scrollable Context (Optional helper text) */}
      <div className="mt-8 text-gray-500 text-sm max-w-lg text-center leading-loose">
        提示：老師偏好諷刺那些「不懂裝懂」或「懶散無知」的行為。
        <br />
        <span className="italic font-bold text-red-700">「學而不思則罔，思而不學則殆，你這是不學也不思則沒救。」</span>
      </div>
    </div>
  );
};

export default App;
