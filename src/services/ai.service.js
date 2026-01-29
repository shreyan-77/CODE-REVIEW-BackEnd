const { GoogleGenAI } = require("@google/genai");

const client = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function reviewCode(code) {
  const prompt = `
You are a senior software engineer.

Review the following code and provide:
- Issues
- Improvements
- Best practices
- Improved version of the code

Code:
${code}
`;

  const response = await client.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
  });

  return response.text;
}

module.exports = { reviewCode };
