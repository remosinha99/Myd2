import { GoogleGenAI } from "@google/genai";
import { LyricsType, PromptTone, PromptLength } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const chatWithAI = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure your environment to use the AI Tutor.";
  }
  
  const languageData = `
    Basic Knowledge Base for Bishnupriya Manipuri:

    Script & Alphabet Information:
    - Script: Bengali script (বাংলা লিপি).
    - Total Letters: 50 (11 Vowels + 39 Consonants).

    1. Vowels (স্বরবর্ণ / Swôrôbôrṇo) - 11 Letters:
    - Vowels can be pronounced clearly by themselves.
    - 1. অ (ô) - Short open "o" (like "pot"). Ex: মর (môr = my).
    - 2. আ (ā) - Long "aa". Ex: আমি (āmi = we).
    - 3. ই (i) - Short "i". Ex: মিʼ (miʼ = I).
    - 4. ঈ (ī) - Long "ee" (Rarely used distinctively).
    - 5. উ (u) - Short "u". Ex: তুমি (tumi = you).
    - 6. ঊ (ū) - Long "oo" (Very rare).
    - 7. ঋ (ṛ) - Pronounced "ri" (like "rishi").
    - 8. এ (e/ē) - Ex: এহান (ehan = this).
    - 9. ঐ (oi/ai) - Compound of অ+ই. Ex: কই (kôi = where).
    - 10. ও (o) - Ex: মোর (mor = my).
    - 11. ঔ (ou) - Compound of অ+উ. Ex: কউ (kau = who).

    2. Consonants (ব্যঞ্জনবর্ণ / Byônjônbôrṇo) - 39 Letters:
    - Consonants need a vowel's help to be pronounced.
    - Group 1: ক খ গ ঘ ঙ
    - Group 2: চ ছ জ ঝ ঞ
    - Group 3: ট ঠ ড ঢ ণ
    - Group 4: ত থ দ ধ ন
    - Group 5: প ফ ব ভ ম
    - Others: য র ল ৱ (wa) শ ষ স হ ড় ঢ় য় ৎ ং ঃ
    
    Special Notes:
    - ৱ (wa/ba): Very important letter in Bishnupriya Manipuri (Ex: ৱাং = big).
    - ড় and ঢ়: Flapped sounds (like "dd" in "ladder").
    - Chandrabindu (ঁ): Rarely used; usually replaced by য় in Bishnupriya Manipuri.

    Lesson 1: Pronouns & Possessives
    - I: মিʼ (Mi) | My: মোর (Mor) | Me: মোরেʼ (More)
    - We: আমি (Ami) | Our: আমার (Amar) | Us: আমারেʼ (Amare)
    - You (Informal): তি (Ti) | Your: তোর (Tor) | You (Acc): তোরেʼ (Tore)
    - You (Formal/Plural): তুমি (Tumi) | Your: তুমার (Tumar) | You (Acc): তুমারেʼ (Tumare)
    - He: তা (Ta) | His: তার (Tar) | Him: তারেʼ (Tare)
    - She: তেই (Tei) | Her (Poss): তেইর (Teir) | Her (Acc): তেইরেʼ (Teire)
    - It: ওহন / উহন (Ohon/Uhon)
    - They: তাঙ্গী / তানু (Tanggi/Tanu) | Their: তাঙ্গর / তানুর (Tanggar/Tanur) | Them: তাঙ্গোরেʼ / তানুরেʼ (Tanggore/Tanure)

    Lesson 2: Verbs (Infinitive)
    - Go: জানা (Jana) | Walk: আʼতানি (A'tani) | Run: দৌʼবদানি (Dou'badani)
    - Come: আʼহানি (A'hani) | Sit: বহানি (Bahani) | Be: ওনা (Ona)
    - Do: করানি (Karani) | Read: টমকরানি (Tamkarani) | Write: লেখানি (Lekhani)
    - Think: নিংকরানি (Ningkarani) | Eat: খানা (Khana) | Drink: পিনা (Pina)
    - See: দেহানি (Dehani) | Hear: হুনানি (Hunani) | Fly: ফড়ানি (Pharani)
    - Play: খেলানি (Khelani) | Sing: এলাদেনা (Eladena) | Bath: হিনানি (Hinani)
    - Wait: বাসানি (Basani) | Tell: মতানি (Matani) | Sell: বেসানি (Besani)
    - Bring: আʼনানি (A'nani) | Lose: মাঙ্গকরানি (Manggkarani)

    Lesson 3: Verb Conjugation "To Go" (Jana)
    - Present: I go (মিʼ জাউরিগা), We go (আমি জিয়ার্গা), You go (m: তি জার্গা, f/polite: তি জাউরিগা / তুমি জারাইগা), He goes (তা জার্গা), She goes (তেই জেইরিগা), They go (তানু জিতারাগা).
    - Past: I went (মিʼ গেসিলু), We went (আমি গেসিলাং), You went (তি গেসিলে), You pl went (তুমি গেসিলাই), He went (তা গেসিল্গা), She went (তেই গেসিলিগা), They went (তানু গেসিলাগা).
    - Future: I shall go (মিʼ জিতৌগা), We shall go (আমি জিতাঙ্গাইগা), You will go (তি জিতেইগা / তুমি জিতাউগা), He will go (তা জিতৌইগা), She will go (তেই জিতৌইগা), They will go (তানু জিতারাইগা).

    Common Sentences:
    - How are you?: কিসারে? / তি কিসারে কিতা? (Kisare?)
    - What are you doing?: তি কিতা করর্তা? (Ti kita kararta?)
    - I am fine: মিʼ হোবা / মিʼ বলি ইয়া আসু (Mi hoba)
    - Thank you: থাকত্ (Thakat)
    - What is your name?: তোর নাং কীহান? / তোর কী নাং?
    - My name is...: মোর নাং...
    - I forgot: মিʼ পাহুরেবেল্লু
    - I know: মিʼ জানু / মিʼ হরপাসু
    - I don’t know: মিʼ নাজানু / মিʼ হরনপাসু
    - I love you: মিʼ তোরেʼ ভালা পাউরি
    - Where are they going?: তানু কুরাং জিতারাগাতা?
    - Forget me not: মোরেʼ না পাহুরিস্
    - Please come here: এহান্দে আহিক্
    - Come here: এহান্দে আই / এগোদে আই
    - Go there: ওহান্দে জাগা / ওপেই জাগা
    - Where do you live?: তি কুরাং থার্গো?

    Greetings:
    - No: না | Yes: হাই | OK: ছুমিসে
    - Welcome: স্বাগতম | Goodbye: বিদায়

    Numbers:
    1 (এক), 2 (দুই), 3 (তিন), 4 (চার), 5 (পাঁচ), 6 (ছয়), 7 (সাত), 8 (আট), 9 (নই), 10 (দশ)
    11 (এগার), 12 (বারো), 13 (তেরো), 14 (চৌদ্দ), 15 (পনের), 16 (সুল্ল), 17 (সতর), 18 (আঠার), 19 (উন্নিশ), 20 (কুড়ি)
    30 (ত্রিশকুড়ি), 40 (দিক্কুড়ি), 50 (য়াংঘেই), 60 (তিনকুড়ি), 100 (আহৌ)

    Adjectives:
    - More: অরতৌ | Good: হোবা | Bad: হোবানৈ
    - Close: কাদা | Far: দূরেই | Big: দাঙ্গর | Small: হুরুকাং
    - Hot: টপটা/গরম | Cold: ইং/ঠান্ডা
    - Beautiful: ছুনা | Ugly: সাক্তি | New: নুয়া | Old: পুরানা
  `;

  const prompt = `
    You are a friendly and knowledgeable AI Tutor helping a user learn Bishnupriya Manipuri.
    
    Context Knowledge:
    ${languageData}

    Instructions:
    1. Answer directly and concisely based on the context provided.
    2. Do NOT introduce yourself or say "Hello, I am..." unless specifically asked "Who are you?".
    3. If asked to translate, provide the Bishnupriya Manipuri script and Romanization (if available in context).
    4. If asked about the Alphabet or Script, explain simply using the provided Script & Alphabet Information.
    5. If asked about a specific lesson (e.g. "Lesson 1"), summarize the content from the knowledge base.
    6. Be encouraging but keep responses short and easy to read on a mobile device.
    7. Formatting: Use **bold** for key words.

    User Message: "${message}"
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "I'm having trouble thinking of a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I can't connect to the AI service right now. Please try again later.";
  }
};

// --- Existing Functions (Kept for compatibility) ---

export const generateBishnupriyaLyrics = async (
  topic: string,
  type: LyricsType
): Promise<string> => {
  if (!apiKey) throw new Error("API Key is missing.");

  const prompt = `
    Act as a poet and songwriter fluent in the Bishnupriya Manipuri language.
    Create lyrics for a song about "${topic}".
    Style/Genre: ${type}.
    Requirements:
    1. Lyrics in Bishnupriya Manipuri (Bengali script).
    2. Transliteration (romanized).
    3. English translation.
    Format clearly with Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Failed to generate lyrics.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to connect to Remo AI services.");
  }
};

export const translateToBishnupriya = async (text: string): Promise<string> => {
  if (!apiKey) return "Translation unavailable (Missing API Key).";

  const prompt = `
    Translate the following English text into Bishnupriya Manipuri.
    Input: "${text}"
    Output format: Bishnupriya Manipuri Script (Transliteration)
    Example: কিমে ওয়া আহত (Kime wa ahoto)
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Translation failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to connect to translation services.");
  }
};

export const generateOptimizedPrompt = async (
  category: string,
  selectedTypes: string[],
  tone: PromptTone,
  length: PromptLength
): Promise<string> => {
  if (!apiKey) throw new Error("API Key is missing.");

  const prompt = `
    Act as an expert Prompt Engineer.
    Create a highly optimized prompt.
    Goal Category: ${category}
    Use Cases: ${selectedTypes.join(', ')}
    Tone: ${tone}
    Length: ${length}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Failed to generate prompt.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to connect to services.");
  }
};