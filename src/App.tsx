import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, RotateCcw, Copy, Maximize2, Minimize2 } from 'lucide-react';
import svgPaths from "./imports/svg-6dlf0ptesf";
import imgSmartiSmartiStudyIconCopy1 from "figma:asset/b696ff293aa226765ea39ee430e71ecb2ed7506b.png";

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: number;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'היי, אני סמארטי סטאדי (סוכנת בינה מלאכותית) ואני אלווה אותך בתהליך הלמידה בקורס. אני שולטת בחומר ויכולה להסביר כל נושא, לפרש מושגים, לעזור בתרגול ולתת דוגמאות. 3 דברים אחרונים: כדי שאענה הכי טוב, כדאי לציין באיזה נושא נתמקד, בכל שלב אפשר להקליק על ריענון כדי להתחיל שיחה חדשה והשיחה איתי אנונימית, אז אפשר להרגיש חופשי...',
      sender: 'bot',
      timestamp: Date.now() - 10000,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        'זו שאלה מעניינת! בואי נעמיק בנושא הזה...',
        'הבנתי את השאלה שלך. הנה הסבר מפורט על הנושא.',
        'תודה על השאלה! אני יכולה לעזור לך עם זה.',
        'זה קשור למה שלמדנו בשיעור הקודם. בואי נחזור על זה.',
      ];

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: 'bot',
        timestamp: Date.now(),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, botMessage]);
    }, 1500 + Math.random() * 1000);
  };

  const handleReset = () => {
    setMessages([
      {
        id: '1',
        text: 'היי, אני סמארטי סטאדי (סוכנת בינה מלאכותית) ואני אלווה אותך בתהליך הלמידה בקורס. אני שולטת בחומר ויכולה להסביר כל נושא, לפרש מושגים, לעזור בתרגול ולתת דוגמאות. 3 דברים אחרונים: כדי שאענה הכי טוב, כדאי לציין באיזה נושא נתמקד, בכל שלב אפשר להקליק על ריענון כדי להתחיל שיחה חדשה והשיחה איתי אנונימית, אז אפשר להרגיש חופשי...',
        sender: 'bot',
        timestamp: Date.now(),
      },
    ]);
    setInputText('');
  };

  const handleCopy = () => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage) {
      navigator.clipboard.writeText(lastMessage.text);
    }
  };

  return (
    <motion.div
      className="content-stretch flex flex-col items-start relative size-full mx-auto"
      data-name="Smarti Study close"
      animate={{
        maxWidth: isFullscreen ? '640px' : '448px'
      }}
      transition={{
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"
        data-name="Container_Header"
      >
        <div className="basis-0 bg-[#2d57a6] grow h-[56px] min-h-px min-w-[384px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0" data-name="Container_Header_2">
          <div className="flex flex-row items-center min-w-inherit size-full">
            <div className="box-border content-stretch flex gap-[8px] h-[56px] items-center min-w-inherit px-[16px] py-[8px] relative w-full">
              <p className="font-['Rubik:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Smarti Study</p>
              <div className="basis-0 content-stretch flex gap-[209px] grow h-full items-start justify-end min-h-px min-w-px relative shrink-0">
                <div className="box-border content-stretch flex flex-col gap-[8px] items-end p-[3px] relative shrink-0" data-name="no_text">
                  <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative rounded-[50px] shrink-0 w-full" data-name="כפתור מסך מלא">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsFullscreen(!isFullscreen)}
                      className="bg-[#2d57a6] box-border content-stretch flex items-center justify-center px-[10px] py-[8px] relative rounded-[50px] shrink-0 cursor-pointer border-0"
                      data-name="כפתור מסך מלא"
                    >
                      {isFullscreen ? <Minimize2 className="w-4 h-4 text-white" /> : <Maximize2 className="w-4 h-4 text-white" />}
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Messages Area */}
      <div ref={scrollAreaRef} className="basis-0 bg-white grow min-h-px min-w-px relative shrink-0 w-full overflow-y-auto">
        <div className="flex flex-col items-end size-full border-r border-l border-[#e7edf8]">
          <div className="box-border content-stretch flex flex-col gap-[24px] items-end p-[16px] relative w-full">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                  className="w-full"
                >
                  {message.sender === 'bot' ? (
                    <div className="content-stretch flex gap-[8px] items-start justify-end relative shrink-0 w-full" data-name="student_answer">
                      <div className="basis-0 grow min-h-px min-w-px relative rounded-bl-[16px] rounded-br-[16px] rounded-tl-[16px] shrink-0" data-name="conversation_box_student">
                        <div className="flex flex-row justify-end size-full">
                          <div className="box-border content-stretch flex gap-[8px] items-start justify-end pl-[48px] pr-[8px] py-[8px] relative w-full">
                            <p className="basis-0 font-['Rubik:Regular',sans-serif] grow leading-[24px] min-h-px min-w-px not-italic relative shrink-0 text-[#182e58] text-[16px] text-right" dir="auto">
                              {message.text}
                            </p>
                          </div>
                        </div>
                      </div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                        className="content-stretch flex gap-[8px] items-center relative shrink-0"
                        data-name="bot_icon"
                      >
                        <div className="relative shrink-0 size-[40px]" data-name="smarti_smarti_study_icon copy 1">
                          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgSmartiSmartiStudyIconCopy1} />
                        </div>
                      </motion.div>
                    </div>
                  ) : (
                    <div className="box-border content-stretch flex gap-[8px] items-start pl-0 pr-[64px] py-0 relative shrink-0 w-full" data-name="bot_answer">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                        className="relative shrink-0 size-[40px]"
                        data-name="Group"
                      >
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
                          <g id="Group">
                            <path d={svgPaths.p70cb200} fill="var(--fill-0, #8BA8DF)" id="Vector" />
                          </g>
                        </svg>
                      </motion.div>
                      <div className={`bg-[#e7edf8] box-border content-stretch flex gap-[8px] items-start justify-end px-[16px] py-[12px] relative rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px] shrink-0 ${isFullscreen ? 'max-w-[400px]' : 'max-w-[280px]'}`} data-name="conversation_box_bot">
                        <p className="basis-0 font-['Rubik:Regular',sans-serif] grow leading-[24px] min-h-px min-w-px not-italic relative shrink-0 text-[#182e58] text-[16px] text-right" dir="rtl">
                          {message.text}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="content-stretch flex gap-[8px] items-start justify-end relative shrink-0 w-full"
                  data-name="bot_thinking"
                >
                  <div className="bg-[#e7edf8] box-border content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[12px] relative rounded-bl-[16px] rounded-br-[16px] rounded-tl-[16px] shrink-0 h-[48px]">
                    <div className="flex gap-[6px] items-center">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -8, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.15,
                            ease: "easeInOut",
                          }}
                          className="w-[8px] h-[8px] rounded-full bg-[#2d57a6]"
                        />
                      ))}
                    </div>
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="content-stretch flex gap-[8px] items-center relative shrink-0"
                    data-name="bot_icon"
                  >
                    <div className="relative shrink-0 size-[40px]" data-name="smarti_smarti_study_icon copy 1">
                      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgSmartiSmartiStudyIconCopy1} />
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-[#f3f6fc] relative rounded-bl-[16px] rounded-br-[16px] shrink-0 w-full"
      >
        <div aria-hidden="true" className="absolute border-[#e7edf8] border-[1px_0px_0px] border-solid inset-0 pointer-events-none rounded-bl-[16px] rounded-br-[16px]" />
        <div className="flex flex-col items-center justify-end size-full">
          <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-end p-[16px] relative w-full">
            <div className="bg-white relative rounded-[24px] shrink-0 w-full" data-name="Text_box">
              <div aria-hidden="true" className="absolute border border-[#e7edf8] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.08)]" />
              <div className="flex flex-col items-center justify-center size-full">
                <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-center px-[24px] py-[16px] relative w-full">
                  <div className="content-stretch flex gap-[24px] items-start justify-center relative shrink-0 w-full">
                    <textarea
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                        }
                      }}
                      placeholder="הקלד את השאלה שלך כאן..."
                      className="basis-0 font-['Rubik:Regular',sans-serif] grow leading-[24px] min-h-[72px] max-h-[144px] min-w-px not-italic relative self-stretch shrink-0 text-[16px] text-black text-right resize-none border-0 outline-none bg-transparent"
                      dir="rtl"
                    />
                  </div>
                  <div className="box-border content-stretch flex items-center p-[0px] relative shrink-0 w-full">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSend}
                      disabled={!inputText.trim()}
                      className="bg-[#2d57a6] box-border flex flex-row gap-[6px] h-[32px] items-center justify-center px-[12px] py-[6px] relative rounded-[22px] shrink-0 cursor-pointer border-0 disabled:opacity-50 disabled:cursor-not-allowed"
                      data-name="BTN_Primary"
                    >
                      <Send className="w-4 h-4 text-white" />
                      <span className="font-['Rubik:Regular',sans-serif] text-white text-[16px]">שליחה</span>
                    </motion.button>
                    <div className="basis-0 content-stretch flex gap-[8px] grow items-start justify-end min-h-px min-w-px relative shrink-0">
                      <button
                        onClick={handleReset}
                        className="bg-white box-border flex flex-row gap-[6px] items-center justify-center pb-[7px] pt-[6px] px-[10px] relative rounded-[17px] shrink-0 cursor-pointer border-0 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#2d57a6]/30 focus-visible:ring-offset-2"
                        data-name="BTN_Secondary_2"
                      >
                        <span className="font-['Rubik:Regular',sans-serif] text-[#213f78] text-[16px]">איפוס שיחה</span>
                        <RotateCcw className="w-4 h-4 text-[#213f78]" />
                      </button>
                      <button
                        onClick={handleCopy}
                        className="bg-white box-border flex flex-row gap-[6px] items-center justify-center pb-[7px] pt-[6px] px-[10px] relative rounded-[17px] shrink-0 cursor-pointer border-0 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[#2d57a6]/30 focus-visible:ring-offset-2"
                        data-name="BTN_Secondary_2"
                      >
                        <span className="font-['Rubik:Regular',sans-serif] text-[#213f78] text-[16px]">העתקה</span>
                        <Copy className="w-4 h-4 text-[#213f78]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}