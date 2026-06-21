import React, { useState, useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import { sendMessage } from './chatAPI';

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

const renderFormattedContent = (text, isBot = true) => {
  if (!text) return '';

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

    if (trimmed === '↓') {
      flushList(lineIndex);
      elements.push(
        <div key={`arrow-${lineIndex}`} className="flex justify-center my-2.5 text-[#8DAAB8] animate-bounce-slow">
          <span className="material-symbols-outlined text-[20px] font-bold">arrow_downward</span>
        </div>
      );
      return;
    }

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

const MENU_OPTIONS = [
  { id: 'services', label: 'What services do you offer?' },
  { id: 'roi', label: 'Calculate my ROI' },
  { id: 'industries', label: 'Which industries do you serve?' },
  { id: 'recommend', label: 'Find the right solution for my business' },
  { id: 'demo', label: 'Book a Demo' },
  { id: 'agent', label: 'Chat with the Agent' },
];

const TOPIC_RESPONSES = {
  services: `**Our Services:**

• **AI Chatbot Integration**: Intelligent chatbots trained on your business, available 24/7 to capture and convert leads.
• **WhatsApp Automation**: Automated lead nurturing and instant replies via WhatsApp Business.
• **Lead Qualification**: AI screening and scoring of every lead based on budget, intent, and timeline.
• **Appointment Booking**: Automated calendar scheduling directly inside the chat — zero manual effort.
• **Automated Follow-Ups**: AI-driven follow-up sequences so no lead ever goes cold.
• **ROI Estimator**: See exactly how much additional revenue automation can generate for your business.`,

  industries: `**Industries We Serve:**

• Real Estate
• EdTech & Coaching
• Healthcare & Clinics
• E-commerce
• Financial Services
• SaaS & Tech Startups

We work with any business that has a sales team and depends on lead conversion.`,
};

// ROI Calculator Component inside Chat Window
const ROICalculator = ({ onDone }) => {
  const [leads, setLeads] = useState('500');
  const [rate, setRate] = useState('5');
  const [value, setValue] = useState('1000');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const l = parseFloat(leads);
    const r = parseFloat(rate);
    const v = parseFloat(value);
    if (!l || !r || !v) return;
    const current = l * (r / 100) * v;
    const projected = l * ((r + 25) / 100) * v;
    const difference = projected - current;
    setResult({ current, projected, difference });
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    background: '#071012',
    border: '1px solid rgba(224, 234, 237, 0.15)',
    borderRadius: '10px',
    color: '#fff',
    fontSize: '16px', // Prevents iOS input auto-zoom
    outline: 'none',
    boxSizing: 'border-box',
    marginTop: '4px',
    transition: 'all 0.2s',
  };

  return (
    <div className="bg-[#182123] rounded-2xl p-4 mb-3 border border-[#e0eaed]/10 shadow-lg">
      <div className="text-[#accbe0] text-sm font-semibold mb-3">
        ROI Calculator
      </div>

      <div className="mb-3">
        <div className="text-[#8DAAB8] text-[11px] font-medium">Monthly Leads</div>
        <input style={inputStyle} type="number" placeholder="e.g. 500" value={leads} onChange={e => setLeads(e.target.value)} className="focus:border-primary/50" />
      </div>
      <div className="mb-3">
        <div className="text-[#8DAAB8] text-[11px] font-medium">Current Conversion Rate (%)</div>
        <input style={inputStyle} type="number" placeholder="e.g. 5" value={rate} onChange={e => setRate(e.target.value)} className="focus:border-primary/50" />
      </div>
      <div className="mb-4">
        <div className="text-[#8DAAB8] text-[11px] font-medium">Average Deal Value ($)</div>
        <input style={inputStyle} type="number" placeholder="e.g. 1000" value={value} onChange={e => setValue(e.target.value)} className="focus:border-primary/50" />
      </div>

      <button 
        onClick={calculate} 
        className={`w-full py-3.5 bg-gradient-to-br from-[#3D5A6C] to-[#8DAAB8] rounded-xl text-white font-semibold text-sm cursor-pointer active:scale-[0.99] transition-all duration-200 ${result ? 'mb-3' : 'mb-0'}`}
      >
        Calculate ROI
      </button>

      {result && (
        <div className="text-[13px] mt-4 animate-reveal-up space-y-2.5">
          <div className="flex justify-between py-2 border-b border-[#e0eaed]/10">
            <span className="text-[#8DAAB8]">Current Monthly Revenue</span>
            <span className="text-[#E0EAED] font-medium">${Math.round(result.current).toLocaleString()}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-[#e0eaed]/10">
            <span className="text-[#8DAAB8]">Projected Revenue (+25% conv)</span>
            <span className="text-[#accbe0] font-bold">${Math.round(result.projected).toLocaleString()}</span>
          </div>
          <div className="flex justify-between py-2 mb-2">
            <span className="text-[#8DAAB8]">Additional Revenue</span>
            <span className="text-[#4ade80] font-bold text-base">+${Math.round(result.difference).toLocaleString()}</span>
          </div>
          <button 
            onClick={onDone} 
            className="w-full py-3 bg-[#3d5a6c]/20 hover:bg-[#3d5a6c]/30 border border-[#3d5a6c]/40 rounded-xl text-[#accbe0] text-xs font-semibold cursor-pointer active:scale-[0.99] transition-transform duration-200"
          >
            Chat with the Agent about this
          </button>
        </div>
      )}
    </div>
  );
};

// Recommendation Quiz Flow Component
const RecommendFlow = ({ onDone }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      q: 'What industry are you in?',
      options: ['Real Estate', 'EdTech & Coaching', 'Healthcare', 'E-commerce', 'Financial Services', 'SaaS / Tech'],
    },
    {
      q: 'How many leads do you get per month?',
      options: ['Less than 50', '50 - 200', '200 - 500', 'More than 500'],
    },
    {
      q: 'What is your biggest sales challenge?',
      options: ['Leads go cold', 'Manual follow-ups', 'Poor lead quality', 'Slow response time'],
    },
  ];

  const handleAnswer = (answer) => {
    const newAnswers = { ...answers, [step]: answer };
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setStep(questions.length);
    }
  };

  const getRec = () => {
    const industry = answers[0] || 'SaaS / Tech';
    const volume = answers[1] || '50 - 200';
    const challenge = answers[2] || 'Leads go cold';

    let primary = "";
    let details = [];
    let explanation = "";

    if (industry === 'Real Estate') {
      if (challenge === 'Poor lead quality') {
        primary = 'AI Lead Qualification + Chatbot Integration';
        explanation = `For Real Estate agencies handling ${volume.toLowerCase()} leads, qualifying intent (budget, buying window, location) automatically before agent hand-off is critical to protect agent time.`;
        details = [
          'Pre-screens inquiries on listings to filter active buyers from casual browsers.',
          'Automatically scores leads based on credit readiness and purchase timeline.',
        ];
      } else {
        primary = 'WhatsApp Nurture + Automated Appointment Booking';
        explanation = `With ${volume.toLowerCase()} property leads, response speed dictates close rates. We automate listing deliveries and schedule physical site visits immediately via WhatsApp.`;
        details = [
          'WhatsApp sequences send brochures and walk-through videos instantly.',
          'Appointment Booking integrates calendar availability for site tours.',
        ];
      }
    } else if (industry === 'EdTech & Coaching') {
      primary = 'WhatsApp Drip Campaigns + Counselor Scheduling';
      explanation = `Maximize student course registration rates. Follow up on curriculum guides downloads instantly and schedule consultation calls.`;
      details = [
        'WhatsApp Automation nurtures students with curriculum and review drops.',
        'Appointment Booking secures consulting calls directly with enrollment advisors.',
      ];
    } else if (industry === 'Healthcare') {
      primary = '24/7 Urgency Triage + Appointment Scheduling';
      explanation = `Handle clinic questions and pre-screen patient urgency before scheduling appointments.`;
      details = [
        'AI Chatbot provides instant clinic answers and symptom checklist reviews.',
        'Appointment Booking enables patient slot scheduling with clinical CRM sync.',
      ];
    } else if (industry === 'E-commerce') {
      primary = 'WhatsApp Cart Recovery + Real-Time Support Chatbot';
      explanation = `Recover lost checkouts via customized WhatsApp broadcast campaigns and provide instant post-purchase support.`;
      details = [
        'WhatsApp Automation triggers cart abandonment and shipping updates.',
        'AI Chatbot handles real-time shipping/order status queries 24/7.',
      ];
    } else {
      // SaaS, Finance, others
      if (challenge === 'Poor lead quality') {
        primary = 'CRM-Sync Lead Scoring + Live Demo Booking';
        explanation = `Score demo signups using intent data and company profiles before sync-routing to your account executives.`;
        details = [
          'Lead Qualification screens accounts based on headcount and budget.',
          'AI Chatbot schedules product demos with qualified accounts.',
        ];
      } else {
        primary = 'AI Chatbot Integration + Lead Nurturing';
        explanation = `Capture and qualify inquiries on your landing pages, sync details to CRM, and trigger instant nurturing sequences.`;
        details = [
          'AI Chatbot captures leads and answers product queries.',
          'Automated Follow-Ups keeps marketing qualified leads engaged.',
        ];
      }
    }

    return { primary, explanation, details };
  };

  const recResult = getRec();

  return (
    <div className="bg-[#182123] border border-[#e0eaed]/10 rounded-2xl p-4 mb-3 shadow-lg">
      {step < questions.length ? (
        <>
          <div className="text-[#accbe0] text-sm font-semibold mb-3">
            {questions[step].q}
          </div>
          <div className="flex flex-col gap-2">
            {questions[step].options.map((opt, i) => (
              <button 
                key={i} 
                onClick={() => handleAnswer(opt)} 
                className="px-4 py-3 bg-[#3d5a6c]/15 hover:bg-[#3d5a6c]/25 border border-[#3d5a6c]/30 rounded-xl text-[#E0EAED] text-[13px] text-left cursor-pointer active:scale-[0.99] transition-all duration-250"
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="text-[#4ade80] text-sm font-semibold mb-2">
            Recommended Solution:
          </div>
          <div className="px-4 py-3 bg-[#3d5a6c]/20 border border-[#3d5a6c]/30 rounded-xl text-[#accbe0] text-sm font-bold mb-3">
            {recResult.primary}
          </div>
          <p className="text-[#E0EAED] text-[13px] leading-relaxed mb-3">
            {recResult.explanation}
          </p>
          <div className="flex flex-col gap-2 mb-4">
            {recResult.details.map((d, i) => (
              <div key={i} className="text-[#8DAAB8] text-xs leading-relaxed pl-2 border-l-2 border-[#3D5A6C]">
                {d}
              </div>
            ))}
          </div>
          <button 
            onClick={() => onDone(recResult)} 
            className="w-full py-3.5 bg-gradient-to-br from-[#3D5A6C] to-[#8DAAB8] rounded-xl text-white font-semibold text-sm cursor-pointer active:scale-[0.99] transition-transform duration-200"
          >
            Chat with the Agent to implement this
          </button>
        </>
      )}
    </div>
  );
};

// Book a Demo Form with EmailJS REST Integration
const DemoForm = ({ onDone }) => {
  const [name, setName] = useState('');
  const [selectedBusiness, setSelectedBusiness] = useState('');
  const [customBusiness, setCustomBusiness] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const BUSINESS_TYPES = ['Real Estate', 'EdTech', 'Healthcare', 'E-commerce', 'Finance', 'SaaS', 'Other'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalBusiness = selectedBusiness === 'Other' ? customBusiness : selectedBusiness;
    if (!name || !finalBusiness || !email || !whatsapp) return;
    setLoading(true);

    try {
      const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_default';
      const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_default';
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'user_default';

      await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: name,
            business_type: finalBusiness,
            contact_info: `Email: ${email} | WhatsApp: ${whatsapp}`,
            email: email,
            whatsapp: whatsapp,
            to_name: 'NexaSell AI Team',
          },
        }),
      });
    } catch (error) {
      console.error('EmailJS submission error, falling back to simulated success.', error);
    } finally {
      setSubmitted(true);
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    background: '#071012',
    border: '1px solid rgba(224, 234, 237, 0.15)',
    borderRadius: '10px',
    color: '#fff',
    fontSize: '16px', // Prevents iOS input auto-zoom
    outline: 'none',
    boxSizing: 'border-box',
    marginTop: '4px',
  };

  if (submitted) {
    return (
      <div className="bg-[#182123] border border-[#e0eaed]/10 rounded-2xl p-4 mb-3 text-center shadow-lg">
        <div className="text-[#4ade80] text-sm font-semibold mb-2">
          Demo Request Received
        </div>
        <p className="text-[#E0EAED] text-[13px] leading-relaxed mb-3">
          Thank you, {name}. Our team will reach out to you within 24 hours.
        </p>
        <button 
          onClick={onDone} 
          className="w-full py-3 bg-[#3d5a6c]/20 hover:bg-[#3d5a6c]/30 border border-[#3d5a6c]/40 rounded-xl text-[#accbe0] text-xs font-semibold cursor-pointer active:scale-[0.99] transition-transform duration-200"
        >
          Chat with the Agent
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#182123] border border-[#e0eaed]/10 rounded-2xl p-4 mb-3 shadow-lg">
      <div className="text-[#accbe0] text-sm font-semibold mb-3">
        Book a Free Demo
      </div>
      <div className="mb-3">
        <div className="text-[#8DAAB8] text-[11px] font-medium">Your Name</div>
        <input style={inputStyle} required type="text" placeholder="e.g. John Doe" value={name} onChange={e => setName(e.target.value)} className="focus:border-primary/50" />
      </div>
      <div className="mb-3">
        <div className="text-[#8DAAB8] text-[11px] font-medium">Business Type</div>
        <select
          style={inputStyle}
          required
          value={selectedBusiness}
          onChange={e => setSelectedBusiness(e.target.value)}
          className="focus:border-primary/50"
        >
          <option value="" disabled style={{ background: '#182123', color: '#8DAAB8' }}>Select business type...</option>
          {BUSINESS_TYPES.map((type, i) => (
            <option key={i} value={type} style={{ background: '#182123', color: '#fff' }}>{type}</option>
          ))}
        </select>
        {selectedBusiness === 'Other' && (
          <input 
            style={{ ...inputStyle, marginTop: '8px' }} 
            required 
            type="text" 
            placeholder="Please specify your business type..." 
            value={customBusiness} 
            onChange={e => setCustomBusiness(e.target.value)} 
            className="focus:border-primary/50"
          />
        )}
      </div>
      <div className="mb-3">
        <div className="text-[#8DAAB8] text-[11px] font-medium">Email Address</div>
        <input style={inputStyle} required type="email" placeholder="e.g. john@example.com" value={email} onChange={e => setEmail(e.target.value)} className="focus:border-primary/50" />
      </div>
      <div className="mb-4">
        <div className="text-[#8DAAB8] text-[11px] font-medium">WhatsApp Number</div>
        <input style={inputStyle} required type="tel" placeholder="e.g. +1 234 567 890" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} className="focus:border-primary/50" />
      </div>
      <button 
        type="submit" 
        disabled={loading} 
        className="w-full py-3.5 bg-gradient-to-br from-[#3D5A6C] to-[#8DAAB8] rounded-xl text-white font-semibold text-sm cursor-pointer disabled:opacity-50 active:scale-[0.99] transition-all duration-200"
      >
        {loading ? 'Submitting...' : 'Submit Request'}
      </button>
    </form>
  );
};

const ChatWindow = ({ onClose, initialTrigger }) => {
  const [phase, setPhase] = useState('menu');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (initialTrigger) {
      const { phase: p, topic: t, data } = initialTrigger;
      setPhase(p);
      setSelectedTopic(t);
      if (p === 'chat' && t === 'roi' && data) {
        const initialUserMsg = `I calculated my ROI: leads=${data.leads}, rate=${data.rate}%, avg value=$${data.dealValue}. Net growth estimated is +$${Math.round(data.difference).toLocaleString()}/mo. How does NexaSell implement this?`;
        setIsTyping(true);
        const newMessages = [{ role: 'user', content: initialUserMsg }];
        setMessages(newMessages);
        
        sendMessage(newMessages)
          .then((reply) => {
            setMessages([...newMessages, { role: 'assistant', content: reply }]);
          })
          .catch(() => {
            setMessages([...newMessages, { role: 'assistant', content: `That ROI is fantastic! An estimated monthly net growth of $${Math.round(data.difference).toLocaleString()} can be achieved. Let's discuss details.` }]);
          })
          .finally(() => {
            setIsTyping(false);
          });
      } else if (p === 'chat') {
        setMessages([
          {
            role: 'assistant',
            content: 'I am your AI Sales Consultant. Ask me anything about our services, pricing, or how we can help your business.',
          },
        ]);
      }
    }
  }, [initialTrigger]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, phase]);

  const handleMenuSelect = (option) => {
    if (option.id === 'agent') {
      setPhase('chat');
      setMessages([
        {
          role: 'assistant',
          content: 'I am your AI Sales Consultant. Ask me anything about our services, pricing, or how we can help your business.',
        },
      ]);
      return;
    }
    setSelectedTopic(option.id);
    setPhase('topic');
  };

  const handleChatWithAgent = (quizRec) => {
    let initialUserMsg = '';
    if (selectedTopic === 'services') {
      initialUserMsg = 'I was just looking at your services. Can you explain how you integrate them?';
    } else if (selectedTopic === 'roi') {
      initialUserMsg = 'I just calculated my ROI and would like to chat about how NexaSell AI implements these solutions.';
    } else if (selectedTopic === 'industries') {
      initialUserMsg = 'I viewed the industries you serve. Can we discuss how you help SaaS or Real Estate businesses specifically?';
    } else if (selectedTopic === 'recommend') {
      if (quizRec && quizRec.primary) {
        initialUserMsg = `I ran the solution finder. My recommended stack is: ${quizRec.primary}. Context: ${quizRec.explanation}. Can we discuss how to integrate these modules?`;
      } else {
        initialUserMsg = 'I just ran the solution finder and want to discuss the recommended integrations.';
      }
    } else if (selectedTopic === 'demo') {
      initialUserMsg = 'I submitted a request to book a demo. Can we chat about what NexaSell can offer in the meantime?';
    }

    setPhase('chat');
    
    if (initialUserMsg) {
      setIsTyping(true);
      const newMessages = [{ role: 'user', content: initialUserMsg }];
      setMessages(newMessages);
      
      // Request AI response with the user prompt
      sendMessage(newMessages)
        .then((reply) => {
          setMessages([...newMessages, { role: 'assistant', content: reply }]);
        })
        .catch(() => {
          setMessages([...newMessages, { role: 'assistant', content: 'Sure! I can help you with that. What specific questions do you have?' }]);
        })
        .finally(() => {
          setIsTyping(false);
        });
    } else {
      setMessages([
        {
          role: 'assistant',
          content: 'Sure! I am here to chat. Let me know what you would like to know.',
        },
      ]);
    }
  };

  const handleSend = async (text) => {
    const userMessage = text || input;
    if (!userMessage.trim()) return;

    const updatedMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(updatedMessages);
    setInput('');
    setIsTyping(true);

    try {
      const reply = await sendMessage(updatedMessages);
      setMessages([...updatedMessages, { role: 'assistant', content: reply }]);
    } catch (error) {
      setMessages([...updatedMessages, {
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again.',
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed z-[1000] overflow-hidden flex flex-col bg-[#0b1517]/85 backdrop-blur-xl border border-[#e0eaed]/10 shadow-[0_12px_40px_rgba(7,16,18,0.6)] rounded-3xl transition-all duration-300 ease-out right-4 bottom-24 w-[calc(100%-32px)] sm:w-[370px] h-[calc(100vh-130px)] sm:h-[580px] max-h-[600px] sm:right-6 sm:bottom-24 md:right-8">

      {/* Header */}
      <div className="px-5 py-4 bg-gradient-to-br from-[#3D5A6C] to-[#8DAAB8] flex justify-between items-center shrink-0 select-none">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px] text-white">bolt</span>
          </div>
          <div>
            <div className="text-white font-bold text-sm font-plus tracking-wide">NexaSell AI</div>
            <div className="text-white/80 text-[11px] flex items-center gap-1 font-semibold">
              <span className="text-[16px] leading-none text-emerald-400">•</span> Online
            </div>
          </div>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          {phase !== 'menu' && (
            <button 
              onClick={() => { setPhase('menu'); setSelectedTopic(null); setMessages([]); }} 
              className="bg-white/15 hover:bg-white/25 border-none text-white px-3 py-1.5 rounded-xl text-[11px] font-semibold cursor-pointer font-plus transition-all duration-200"
            >
              ← Menu
            </button>
          )}
          <button
            onClick={onClose}
            className="bg-white/20 hover:bg-white/35 border-none text-white w-7 h-7 rounded-full cursor-pointer text-xs flex items-center justify-center transition-all duration-200"
            aria-label="Close chat"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Message / Content Body */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col">

        {/* PHASE 1: Menu Option View */}
        {phase === 'menu' && (
          <>
            <div className="text-[#E0EAED] text-sm mb-4 leading-relaxed font-medium">
              Hi. I am your AI Sales Consultant. What would you like to know?
            </div>
            <div className="flex flex-col gap-2">
              {MENU_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleMenuSelect(option)}
                  className="px-4 py-3 bg-[#3d5a6c]/20 hover:bg-[#3d5a6c]/30 border border-[#3d5a6c]/50 rounded-xl text-[#E0EAED] text-sm text-left flex items-center gap-2.5 transition-colors duration-200 cursor-pointer active:scale-[0.99]"
                >
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* PHASE 2: Topic Details View */}
        {phase === 'topic' && (
          <>
            {selectedTopic === 'roi' && <ROICalculator onDone={handleChatWithAgent} />}
            {selectedTopic === 'recommend' && <RecommendFlow onDone={handleChatWithAgent} />}
            {selectedTopic === 'demo' && <DemoForm onDone={handleChatWithAgent} />}
            
            {selectedTopic && TOPIC_RESPONSES[selectedTopic] && (
              <>
                <div className="bg-[#182123] border border-[#e0eaed]/10 rounded-xl p-4 text-[#E0EAED] text-sm leading-relaxed mb-3 whitespace-normal">
                  {renderFormattedContent(TOPIC_RESPONSES[selectedTopic])}
                </div>
                <button
                  onClick={handleChatWithAgent}
                  className="w-full py-3.5 px-4 bg-gradient-to-br from-[#3D5A6C] to-[#8DAAB8] text-white rounded-xl font-semibold text-sm cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-[#3D5A6C]/20 hover:scale-[1.01] active:scale-[0.99] transition-transform duration-200"
                >
                  Chat with the Agent
                </button>
              </>
            )}
          </>
        )}

        {/* PHASE 3: Context-Aware Chat */}
        {phase === 'chat' && (
          <>
            {messages.map((msg, index) => (
              <ChatMessage key={index} message={msg} />
            ))}
            
            {isTyping && (
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3D5A6C] to-[#8DAAB8] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px] text-white">bolt</span>
                </div>
                <div className="px-4 py-3 bg-[#182123] border border-[#e0eaed]/10 rounded-[18px_18px_18px_4px] text-[#accbe0] text-sm">
                  typing...
                </div>
              </div>
            )}
          </>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Field - ONLY in Chat Phase */}
      {phase === 'chat' && (
        <div className="p-3 border-t border-[#3d5a6c]/20 flex gap-2 shrink-0 bg-[#0b1517]/60 backdrop-blur-md">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 bg-[#071012] border border-[#e0eaed]/15 rounded-full px-4 py-2.5 text-white text-base md:text-sm outline-none focus:border-primary/50 transition-colors"
          />
          <button
            onClick={() => handleSend()}
            className="bg-gradient-to-br from-[#3D5A6C] to-[#8DAAB8] rounded-full w-10 h-10 cursor-pointer flex items-center justify-center text-white shadow-md hover:scale-105 active:scale-95 transition-transform duration-200 shrink-0"
            aria-label="Send message"
          >
            <span className="material-symbols-outlined text-[20px] text-white select-none">send</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ChatWindow;