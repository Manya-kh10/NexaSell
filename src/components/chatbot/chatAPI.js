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
          content: knowledgeBase + "\n\n" +
            "CRITICAL SYSTEM INSTRUCTIONS:\n" +
            "1. FORMATTING MANDATE: You must structure your responses with formatting at all costs. Do not output solid paragraphs of text when listing features, services, or facts. Avoid long narratives.\n" +
            "2. MULTIPLE FACTS / DIFFERENT INFO: If your response contains multiple facts, features, options, or different pieces of information, you MUST format them as a bulleted list using the pointer symbol (•). Every single item must be on its own line starting with '• ' (e.g., • Item A \\n • Item B). Never combine multiple distinct points into a single text block.\n" +
            "3. SEQUENTIAL PROCEDURES / TIMELINES: If describing a process, timeline, or step-by-step sequence, you MUST format it as a vertical flowchart. Write each step on its own line, and separate consecutive steps with a centered down arrow (↓) on a line by itself. For example:\n" +
            "Step 1 Name\n" +
            "↓\n" +
            "Step 2 Name\n" +
            "↓\n" +
            "Step 3 Name\n" +
            "4. NO EMOJIS: Do not use any emojis (no 🤖, 📊, etc.) under any circumstances. Use only plain text, bullet points (•), and down arrows (↓).\n" +
            "5. BOLD HEADERS: Use double asterisks to bold headers, titles, or important labels (e.g., **Our Services:**). The parser will render **text** as bold HTML, so use them properly for structure.\n" +
            "6. CONCISENESS: Keep descriptions for each point short, clear, and action-oriented. Be direct.",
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