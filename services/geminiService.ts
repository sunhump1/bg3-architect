
import { GoogleGenAI, Type } from "@google/genai";
import { Build, ClassName, WikiData } from "../types";
import { STATIC_WIKI_DATA } from "../data/wikiData";

// Helper to generate a unique ID
const generateId = () => Math.random().toString(36).substr(2, 9);

export const fetchBuilds = async (
  count: number = 3,
  classFilter?: string
): Promise<Build[]> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Generate ${count} distinct, highly detailed, and min-maxed Baldur's Gate 3 character builds.${
    classFilter ? ` Focus explicitly on the ${classFilter} class.` : ""
  } 
  Ensure they are mechanically optimized for Tactician/Honour Mode.
  Include precise ability scores, the best-in-slot equipment for Act 3, a concise leveling guide highlighting key power spikes, and a specific strategy guide for combat rotations.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "A creative, lore-friendly name for the build" },
              class: { type: Type.STRING, description: "The primary class name" },
              subclass: { type: Type.STRING, description: "The specific subclass" },
              race: { type: Type.STRING, description: "The optimal race choice" },
              background: { type: Type.STRING, description: "The background choice" },
              role: { 
                  type: Type.STRING, 
                  enum: ['Tank', 'Melee', 'Ranged', 'Caster', 'Support', 'Controller', 'Face'],
                  description: "The primary combat role" 
              },
              description: { type: Type.STRING, description: "A compelling flavor description of the playstyle (2-3 sentences)" },
              abilityScores: {
                type: Type.OBJECT,
                properties: {
                  STR: { type: Type.INTEGER },
                  DEX: { type: Type.INTEGER },
                  CON: { type: Type.INTEGER },
                  INT: { type: Type.INTEGER },
                  WIS: { type: Type.INTEGER },
                  CHA: { type: Type.INTEGER },
                },
                required: ["STR", "DEX", "CON", "INT", "WIS", "CHA"]
              },
              keyEquipment: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    slot: { type: Type.STRING, description: "e.g. Head, Body, Main Hand" },
                    name: { type: Type.STRING },
                    rarity: { type: Type.STRING, enum: ['Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary'] },
                    description: { type: Type.STRING },
                    act: { type: Type.INTEGER, description: "The game Act where this item is found (1, 2, or 3)" }
                  },
                  required: ["slot", "name", "rarity"]
                }
              },
              levelingGuide: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    level: { type: Type.INTEGER },
                    summary: { type: Type.STRING },
                    features: {
                      type: Type.ARRAY,
                      items: {
                          type: Type.OBJECT,
                          properties: {
                              name: { type: Type.STRING },
                              type: { type: Type.STRING, enum: ['Spell', 'Cantrip', 'Feat', 'Passive', 'Action', 'Reaction', 'Bonus Action'] },
                              description: { type: Type.STRING }
                          },
                          required: ["name", "type", "description"]
                      }
                    }
                  },
                  required: ["level", "summary", "features"]
                }
              },
              strategyGuide: {
                  type: Type.ARRAY,
                  items: {
                      type: Type.OBJECT,
                      properties: {
                          name: { type: Type.STRING, description: "Step name, e.g., 'Pre-Buff', 'Opening Round'" },
                          description: { type: Type.STRING, description: "Detailed instruction for this step." }
                      },
                      required: ["name", "description"]
                  }
              },
              pros: { type: Type.ARRAY, items: { type: Type.STRING } },
              cons: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["name", "class", "subclass", "race", "role", "description", "abilityScores", "keyEquipment", "levelingGuide", "pros", "cons"]
          }
        }
      }
    });

    let rawData = response.text;
    if (!rawData) return [];

    // Sanitize output in case the model wraps JSON in markdown blocks
    rawData = rawData.replace(/```json/g, '').replace(/```/g, '').trim();

    const builds: any[] = JSON.parse(rawData);
    
    return builds.map(b => ({
      ...b,
      id: generateId(),
      // Normalize class name to match Enum or fallback
      class: Object.values(ClassName).find(c => c.toLowerCase() === b.class.toLowerCase()) || b.class
    }));

  } catch (e) {
    console.error("Failed to generate or parse builds", e);
    throw new Error("Failed to conjure builds from the Weave.");
  }
};

export const fetchWikiInfo = async (term: string, category: string): Promise<WikiData> => {
    // 1. Local Cache Lookup (Instant)
    const normalizedTerm = term.toLowerCase().trim();
    if (STATIC_WIKI_DATA[normalizedTerm]) {
      return Promise.resolve(STATIC_WIKI_DATA[normalizedTerm]);
    }

    // 2. Fallback to Gemini AI
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key missing");
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `Provide detailed game wiki information for the Baldur's Gate 3 topic: "${term}" which is a "${category}".
    
    Return a JSON object with:
    - description: A clear, concise description of what it is.
    - stats: An array of specific strings detailing numerical stats, damage dice, cooldowns, or passive effect details (e.g. "1d8 Slashing", "+2 Enchantment", "Short Rest cooldown").
    - acquisition: Precisely where to find it, which quest it is associated with, or who sells it (Act 1/2/3).
    - strategy: A short tip on how to use it effectively in a min-maxed build.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        category: { type: Type.STRING },
                        description: { type: Type.STRING },
                        stats: { type: Type.ARRAY, items: { type: Type.STRING } },
                        acquisition: { type: Type.STRING },
                        strategy: { type: Type.STRING }
                    },
                    required: ["description", "stats", "acquisition", "strategy"]
                }
            }
        });

        const text = response.text;
        if (!text) throw new Error("No data returned");
        const data = JSON.parse(text);

        return {
            name: term,
            category: category,
            ...data
        };
    } catch (e) {
        console.error("Wiki fetch failed", e);
        throw new Error("Could not fetch wiki data.");
    }
};
