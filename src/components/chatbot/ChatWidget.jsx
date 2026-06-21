import React, { useState, useEffect } from 'react';
import ChatWindow from './ChatWindow';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [initialTrigger, setInitialTrigger] = useState(null);

  useEffect(() => {
    const handleOpenDemo = () => {
      setInitialTrigger({ phase: 'topic', topic: 'demo' });
      setIsOpen(true);
    };

    const handleOpenGeneral = () => {
      setInitialTrigger({ phase: 'menu', topic: null });
      setIsOpen(true);
    };

    const handleOpenROI = (e) => {
      setInitialTrigger({ phase: 'chat', topic: 'roi', data: e.detail });
      setIsOpen(true);
    };

    window.addEventListener('open-chat-demo', handleOpenDemo);
    window.addEventListener('open-chat-general', handleOpenGeneral);
    window.addEventListener('open-chat-roi', handleOpenROI);

    return () => {
      window.removeEventListener('open-chat-demo', handleOpenDemo);
      window.removeEventListener('open-chat-general', handleOpenGeneral);
      window.removeEventListener('open-chat-roi', handleOpenROI);
    };
  }, []);

  return (
    <>
      {isOpen && (
        <ChatWindow 
          onClose={() => {
            setIsOpen(false);
            setInitialTrigger(null);
          }} 
          initialTrigger={initialTrigger}
        />
      )}

      <button
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
            setInitialTrigger(null);
          } else {
            setIsOpen(true);
          }
        }}
        className="fixed bottom-6 right-6 w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#3D5A6C] to-[#8DAAB8] border-none cursor-pointer shadow-[0_4px_20px_rgba(61,90,108,0.4)] z-[1001] flex items-center justify-center text-[#E0EAED] transition-transform duration-200 ease-out hover:scale-110 active:scale-95"
        aria-label="Toggle chat widget"
      >
        <span className="material-symbols-outlined text-[28px] text-[#E0EAED] select-none">
          {isOpen ? 'close' : 'chat'}
        </span>
      </button>
    </>
  );
};

export default ChatWidget;