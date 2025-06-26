import { Inngest} from "inngest";

export const inngest = new Inngest({
    id: 'marketpulse',
    ai: { gemini: { apiKey: process.env.GEMINI_API_KEY! }}
})
