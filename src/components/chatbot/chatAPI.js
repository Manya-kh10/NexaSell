import knowledgeBase from './knowledgeBase';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export const sendMessage = async (conversationHistory) => {
  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.REACT_APP_GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: knowledgeBase + "\n\nCRITICAL: Keep your responses concise (max 3 sentences). Follow these output formatting rules:\n1. SEQUENTIAL PROCEDURES: If describing a step-by-step sequence or process (first this, then that), format it as a vertical flowchart with each step on a separate line, separated by a centered down arrow (↓) on its own line (e.g., Website Visitor \\n ↓ \\n AI Chatbot). Keep it clean.\n2. IMPORTANT FACTS & LISTS: If stating multiple facts or non-sequential points, use bullet points (•) for the main answer parts.\n3. CONVERSATIONAL DEFAULT: Do not use bullet points or flowcharts for everything. Use simple plain text for greetings, general inquiries, and demo booking invitations, keeping invitations in separate concluding paragraphs.\n4. STRICT EMOJI BAN: Do not output any emojis under any circumstances (no 🤖, 📊, 💬, 🛠️, 🎯, etc.). Use only plain text and the specified formatting markers (•, ↓).",
        },
        ...conversationHistory,
      ],
      temperature: 0.7,
      max_tokens: 1024,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || 'Something went wrong with the API');
  }

  return data.choices[0].message.content;
};