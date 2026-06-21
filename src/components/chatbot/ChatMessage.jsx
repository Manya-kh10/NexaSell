import React from 'react';

const formatMarkdownText = (text) => {
  if (!text) return '';
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return <strong key={index} className="font-bold text-white">{part}</strong>;
    }
    return part;
  });
};

const ChatMessage = ({ message }) => {
  const isBot = message.role === 'assistant';

  return (
    <div className={`flex mb-3 items-end gap-2 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3d5a6c] to-[#8daab8] flex items-center justify-center shrink-0 select-none">
          <span className="material-symbols-outlined text-[16px] text-white">bolt</span>
        </div>
      )}

      <div
        className={`max-w-[78%] px-4 py-3 text-[13.5px] leading-relaxed text-[#E0EAED] shadow-md whitespace-pre-wrap font-sans ${
          isBot 
            ? 'rounded-[16px_16px_16px_4px] bg-[#182123]/70 border border-[#e0eaed]/10' 
            : 'rounded-[16px_16px_4px_16px] bg-gradient-to-br from-[#3D5A6C] to-[#5C7D90]'
        }`}
      >
        {formatMarkdownText(message.content)}
      </div>
    </div>
  );
};

export default ChatMessage;