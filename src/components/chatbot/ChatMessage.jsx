import React from 'react';

const parseBoldText = (text, keyPrefix) => {
  if (!text) return '';
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      return <strong key={`${keyPrefix}-bold-${index}`} className="font-bold text-white">{part}</strong>;
    }
    return part;
  });
};

const renderFormattedContent = (text, isBot) => {
  if (!text) return '';

  // If not bot, we don't need lists/arrows parsing, just standard bold
  if (!isBot) {
    return parseBoldText(text, 'user');
  }

  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let inList = false;

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`list-${keyPrefix}`} className="list-none my-2 pl-0 space-y-2">
          {listItems}
        </ul>
      );
      listItems = [];
      inList = false;
    }
  };

  lines.forEach((line, lineIndex) => {
    const trimmed = line.trim();

    // Check for vertical arrow
    if (trimmed === '↓') {
      flushList(lineIndex);
      elements.push(
        <div key={`arrow-${lineIndex}`} className="flex justify-center my-2.5 text-[#8DAAB8] animate-bounce-slow">
          <span className="material-symbols-outlined text-[20px] font-bold">arrow_downward</span>
        </div>
      );
      return;
    }

    // Check if it starts with bullet (•, *, -)
    const bulletMatch = line.match(/^(\s*)(•|\*|-)\s+(.*)$/);
    if (bulletMatch) {
      inList = true;
      const content = bulletMatch[3];
      listItems.push(
        <li key={`li-${lineIndex}`} className="flex items-start gap-2 text-left mb-1.5 leading-relaxed text-[#E0EAED]">
          <span className="text-[#8DAAB8] text-[12px] mt-1 shrink-0 select-none">✦</span>
          <span className="flex-1 text-[13.5px]">{parseBoldText(content, lineIndex)}</span>
        </li>
      );
    } else {
      flushList(lineIndex);
      if (trimmed === '') {
        // Spacer for empty lines
        elements.push(<div key={`empty-${lineIndex}`} className="h-1.5" />);
      } else {
        elements.push(
          <div key={`p-${lineIndex}`} className="mb-2 leading-relaxed text-[#E0EAED] text-[13.5px]">
            {parseBoldText(line, lineIndex)}
          </div>
        );
      }
    }
  });

  flushList(lines.length);
  return elements;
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
        className={`max-w-[78%] px-4 py-3 text-[13.5px] leading-relaxed text-[#E0EAED] shadow-md font-sans ${
          isBot 
            ? 'rounded-[16px_16px_16px_4px] bg-[#182123]/70 border border-[#e0eaed]/10 whitespace-normal' 
            : 'rounded-[16px_16px_4px_16px] bg-gradient-to-br from-[#3D5A6C] to-[#5C7D90] whitespace-pre-wrap'
        }`}
      >
        {renderFormattedContent(message.content, isBot)}
      </div>
    </div>
  );
};

export default ChatMessage;