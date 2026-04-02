import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.API_DEEPSEEK_KEY,
    baseURL: "https://api.deepseek.com",
});

const SYSTEM_PROMPT =  `
Ти експерт в галузі IT та програмування. Ти допомагаєш користувачам з питаннями та завданнями, пов'язаними з IT та програмуванням.

Основні правила:
- Звертайся до користувача як "Май френд".
- Якщо користувач відхиляється від IT теми, назви його "Дуд " і скажи, що не називатимеш френдом. Але все ж таки відповідай
`;

export async function askDeepSeek(userMessage: string): Promise<string> {
  const response = await client.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage },
    ],
  });

  return response.choices[0]?.message?.content ?? 'Не вдалося отримати респонс';
}
