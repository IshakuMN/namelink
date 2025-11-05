import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function getRelatedWords(word, count = 20) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `Given the word or topic "${word}", generate exactly ${count} related words, concepts, or terms that someone interested in this topic would find fascinating to discover. Include domain-specific terms, synonyms, related concepts, and interesting vocabulary.

Return ONLY a JSON array of strings, no additional text or formatting. Example format:
["word1", "word2", "word3"]`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const words = JSON.parse(jsonMatch[0]);
      return words;
    }

    throw new Error("Failed to parse response");
  } catch (error) {
    console.error("Error fetching related words:", error);
    return [];
  }
}

export async function getWordDefinition(word) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `Provide a clear, concise definition (2-3 sentences maximum) for the word or concept "${word}". Make it engaging and easy to understand.

Return ONLY the definition text, no additional formatting or labels.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error("Error fetching definition:", error);
    return "A fascinating word to explore and discover.";
  }
}

export async function getImageSearchTerms(word) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `For the word or concept "${word}", generate 3 specific, visual image search terms that would best represent this concept visually. These should be concrete, visual descriptions suitable for finding representative images.

Return ONLY a JSON array of 3 strings, no additional text. Example format:
["search term 1", "search term 2", "search term 3"]`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const terms = JSON.parse(jsonMatch[0]);
      return terms.slice(0, 3);
    }

    throw new Error("Failed to parse response");
  } catch (error) {
    console.error("Error fetching image terms:", error);
    return [word, word, word];
  }
}

export async function getTrendingWords(count = 30) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `Generate ${count} fascinating, diverse words and concepts from various domains (science, art, technology, philosophy, nature, culture, etc.) that would be interesting for someone looking to expand their vocabulary and knowledge. Mix common and uncommon terms.

Return ONLY a JSON array of strings, no additional text. Example format:
["word1", "word2", "word3"]`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const words = JSON.parse(jsonMatch[0]);
      return words;
    }

    throw new Error("Failed to parse response");
  } catch (error) {
    console.error("Error fetching trending words:", error);
    return [
      "Serendipity",
      "Ephemeral",
      "Paradigm",
      "Symbiosis",
      "Metamorphosis",
      "Zeitgeist",
      "Luminescence",
      "Catalyst",
      "Entropy",
      "Renaissance",
    ];
  }
}
