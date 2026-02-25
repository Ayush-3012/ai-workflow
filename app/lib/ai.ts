import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
})

export async function analyzeLead(message: string) {
  const completion = await openai.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "system",
        content: `
        You are a lead classification AI.

        Return ONLY valid JSON.

        Example: {
          "intent": "course inquiry",
          "score": 8
        }
        `
      },
      {
        role: "user",
        content: message
      }
    ]
  })

  const text = completion.choices[0].message.content || "{}"

  try {
    return JSON.parse(text)
  } catch {
    return {
      intent: "unknown",
      score: 5
    }
  }
}