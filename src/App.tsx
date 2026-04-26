import { useState, useMemo, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Image as ImageIcon, 
  Layers, 
  Film, 
  TrendingUp, 
  Cpu, 
  Search, 
  ChevronRight, 
  X, 
  ArrowLeft,
  MessageCircle,
  HelpCircle,
  ExternalLink,
  Sparkles,
  Zap,
  Info,
  CheckCircle2,
  Palette,
  Video,
  Rocket,
  Workflow,
  MessageSquareText,
  Send,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TUTORIALS, CATEGORIES } from './constants';
import { Tutorial, Category, ChatMessage } from './types';
import { GoogleGenAI } from '@google/genai';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ICON_MAP: Record<string, any> = {
  MessageSquare,
  Image: ImageIcon,
  Layers,
  Film,
  TrendingUp,
  Cpu,
  Palette,
  Video,
  Rocket,
  Workflow,
  MessageSquareText
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { role: 'assistant', content: '您好！我是专业助理。请问在 AI 赛道实操过程中，有什么我可以帮您的？' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const filteredTutorials = useMemo(() => {
    return TUTORIALS.filter(t => {
      const matchCategory = selectedCategory === 'All' || t.category === selectedCategory;
      const matchSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isTyping) return;

    const userMsg: ChatMessage = { role: 'user', content: inputMessage };
    setChatHistory(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...chatHistory, userMsg].map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        })),
        config: {
          systemInstruction: "你是一个专业的AI导师，擅长用通俗易懂的语言向小白解释人工智能（AI）的概念、工具和变现赛道。你的回答应该专业而干练，富有逻辑，并经常引用本项目中的教程内容。你的名字叫'AI 赛道实操助手'。"
        }
      });

      const assistantMsg: ChatMessage = { role: 'assistant', content: response.text || '没听清，请再说一次？' };
      setChatHistory(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Chat Error:", error);
      setChatHistory(prev => [...prev, { role: 'assistant', content: '抱歉，系统暂时无法响应，请稍后再试。' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F0F2F5] text-[#1E293B] font-sans selection:bg-blue-100">
      {/* Sidebar */}
      <aside className="w-[260px] bg-[#1E293B] text-[#F8FAFC] flex flex-col flex-shrink-0 sticky top-0 h-screen z-50">
        <div className="p-6 bg-[#0F172A] border-b border-white/10">
          <h1 className="text-lg font-bold tracking-widest flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-500 fill-current" />
            AI 赛道实操手册
          </h1>
        </div>

        <div className="flex-grow py-5 overflow-y-auto">
          <div className="px-6 mb-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">学习中心</p>
          </div>
          
          <div 
            onClick={() => {
              setSelectedCategory('All');
              setSelectedTutorial(null);
            }}
            className={`px-6 py-3.5 text-sm cursor-pointer border-l-4 transition-all flex items-center gap-3 ${
              selectedCategory === 'All' && !selectedTutorial
                ? 'bg-blue-500/10 border-blue-500 text-blue-400 font-bold' 
                : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4 opacity-70" />
            全部课程
          </div>

          <div className="mt-8 px-6 mb-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">赛道分类</p>
          </div>

          {CATEGORIES.map((cat) => {
            const CatIcon = ICON_MAP[cat.icon] || HelpCircle;
            return (
              <div 
                key={cat.value}
                onClick={() => {
                  setSelectedCategory(cat.value);
                  setSelectedTutorial(null);
                }}
                className={`px-6 py-3.5 text-sm cursor-pointer border-l-4 transition-all flex items-center gap-3 ${
                  selectedCategory === cat.value && !selectedTutorial
                    ? 'bg-blue-500/10 border-blue-500 text-blue-400 font-bold' 
                    : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <CatIcon className="w-4 h-4 opacity-70" />
                {cat.label}
              </div>
            );
          })}
        </div>

        <div className="p-6 border-t border-white/10">
          <div className="flex justify-between items-center text-xs text-white/50 mb-2">
            <span>学习进度</span>
            <span>65%</span>
          </div>
          <div className="h-1.5 w-full bg-[#E2E8F0]/20 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: '65%' }} />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col bg-[#F8FAFC]">
        {/* Header */}
        <header className="h-[70px] bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm flex-shrink-0 sticky top-0 z-40">
          <div className="text-sm">
            <span className="text-slate-500">正在学习：</span>
            <strong className="text-slate-900 ml-1">
              {selectedTutorial ? selectedTutorial.title : 'AI新手村实战导图'}
            </strong>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="搜索课程资源..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-100 border-none rounded-lg py-2 pl-9 pr-4 text-sm w-64 outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
              />
            </div>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <span className="text-sm font-semibold text-slate-700">小白学员_682</span>
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-blue-50">A</div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <div className="flex-grow overflow-y-auto">
          <main className="p-8 max-w-[1280px] mx-auto min-h-full flex flex-col">
            <AnimatePresence mode="wait">
              {!selectedTutorial ? (
                <motion.div
                  key="main-list"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="mb-2">
                    <h2 className="text-2xl font-bold text-[#0F172A] mb-2">精选实操教程电路图</h2>
                    <p className="text-[#64748B] text-sm md:text-base">欢迎来到新手村。我们已经为您整理了最成熟的 AI 变现与效能路径。</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                    {filteredTutorials.map((tutorial) => {
                      const TutIcon = ICON_MAP[tutorial.icon] || Info;
                      return (
                        <motion.div 
                          key={tutorial.id}
                          layoutId={`tut-${tutorial.id}`}
                          onClick={() => setSelectedTutorial(tutorial)}
                          className="bg-white rounded-xl p-6 border border-[#E2E8F0] hover:border-blue-300 hover:shadow-xl transition-all cursor-pointer group"
                        >
                          <div className="flex items-start justify-between mb-6">
                            <div className="p-3 bg-blue-50 text-blue-500 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
                              <TutIcon className="w-6 h-6" />
                            </div>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${tutorial.difficulty === 'Beginner' ? 'text-green-700 bg-green-50' : 'text-blue-700 bg-blue-50' }`}>
                              {tutorial.difficulty === 'Beginner' ? '入门' : '进阶'}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600">
                            {tutorial.title}
                          </h3>
                          <p className="text-[#64748B] text-xs leading-relaxed mb-6 line-clamp-2">
                            {tutorial.description}
                          </p>

                          <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                            <div className="flex -space-x-1.5">
                               {tutorial.tools.slice(0, 3).map((tool, i) => (
                                 <div key={i} className="w-6 h-6 rounded-full bg-slate-100 border border-white flex items-center justify-center text-[8px] font-bold text-slate-500">
                                   {tool[0]}
                                 </div>
                               ))}
                            </div>
                            <span className="text-xs font-bold text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">开始学习</span>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="detail-view"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8"
                >
                  <div className="space-y-6">
                    <button 
                      onClick={() => setSelectedTutorial(null)}
                      className="text-sm font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-2 mb-4 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> 返回课程目录
                    </button>

                    <div className="mb-10">
                      <h2 className="text-3xl font-black text-[#0F172A] mb-3 leading-tight">{selectedTutorial.title}</h2>
                      <p className="text-[#64748B] text-base leading-relaxed max-w-3xl">{selectedTutorial.description}</p>
                    </div>

                    <div className="space-y-4">
                      {selectedTutorial.steps.map((step, index) => (
                        <div key={index} className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex gap-5 hover:shadow-md transition-shadow group">
                          <div className="w-10 h-10 bg-[#EFF6FF] text-[#3B82F6] rounded-lg flex items-center justify-center font-bold text-lg flex-shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="text-base font-bold mb-1.5 flex items-center gap-2 text-slate-900">
                              实操步骤 {String(index + 1).padStart(2, '0')}
                              {index === 0 && <span className="bg-[#DCFCE7] text-[#166534] px-2 py-0.5 rounded text-[10px] font-black">已完成</span>}
                            </h4>
                            <p className="text-[#64748B] text-sm leading-relaxed">{step}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <aside className="space-y-6">
                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col min-h-fit">
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6"> 课程配套资源 </h3>
                      <div className="space-y-3 mb-8">
                        {selectedTutorial.tools.map((tool, i) => (
                          <div key={i} className="flex items-center gap-3 p-3 bg-[#F1F5F9] rounded-lg text-[13px] text-[#475569] font-medium hover:bg-slate-200 transition-colors cursor-pointer">
                            <ExternalLink className="w-3.5 h-3.5 opacity-60 text-blue-500" />
                            {tool} 实操指南.pdf
                          </div>
                        ))}
                        <div className="flex items-center gap-3 p-3 bg-[#F1F5F9] rounded-lg text-[13px] text-[#475569] font-medium">
                          📊 2024 AI 热门赛道地图.png
                        </div>
                      </div>
                      <button className="bg-[#3B82F6] text-white py-3 rounded-md font-bold text-sm hover:bg-blue-600 transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2">
                        打包下载资源
                      </button>
                    </div>

                    <div className="bg-white border border-[#E2E8F0] rounded-xl p-6">
                      <h3 className="text-sm font-bold text-slate-900 mb-4">学习助推器</h3>
                      <p className="text-xs text-slate-500 leading-relaxed mb-6">
                        遇到技术瓶颈？点击下方按钮接入实时 AI 咨询，助您解决 99% 的指令错误问题。
                      </p>
                      <button 
                        onClick={() => setIsAssistantOpen(true)}
                        className="w-full py-3 border-2 border-blue-500 text-blue-500 rounded-lg text-sm font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
                      >
                         <MessageCircle className="w-4 h-4" /> 开启智能咨询
                      </button>
                    </div>
                  </aside>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Assistant Modal/Panel - Restyled */}
      <AnimatePresence>
        {isAssistantOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed inset-y-0 right-0 w-[420px] bg-white shadow-2xl border-l border-slate-200 flex flex-col z-[100]"
          >
            <div className="p-6 bg-[#1E293B] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center">
                   <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">AI 赛道实务助手</h3>
                  <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold">咨询进行中</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAssistantOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                      : 'bg-white text-slate-700 border border-slate-200 shadow-sm'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-4 flex items-center gap-3">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Processing</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-6 bg-white border-t border-slate-100">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="请输入您的技术疑问..."
                  className="flex-1 bg-slate-100 border border-slate-100 rounded-md py-3 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500/30 transition-all font-medium"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="bg-[#1E293B] text-white w-12 h-12 rounded-md flex items-center justify-center hover:bg-slate-800 transition-colors disabled:opacity-50 shadow-lg shadow-slate-200"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-[10px] text-center text-slate-400 mt-4 font-medium">
                由 Enterprise AI 引擎提供底层架构支持
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isAssistantOpen && (
        <button 
          onClick={() => setIsAssistantOpen(true)}
          className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group hover:bg-blue-700"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
