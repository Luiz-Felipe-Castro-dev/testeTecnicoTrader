import { Router, RequestHandler } from "express";
import OpenAI from "openai";

const OPENAIKEY = process.env.SERVER_PORT;
const openai = new OpenAI({
    apiKey: OPENAIKEY
});

export const router = Router();

const Create: RequestHandler = async (req, res) => {
   

    // const { input } = req.body;
    const response = await openai.responses.create({
        model: "gpt-4o-mini",
        input: [{
            role: 'user',
            content: [
                {
                    type: "input_text",
                    text: `{ "userData":   [
        {
            "userId": "user_123",
            "type": "purchase",
            "value": 99.90,
            "timestamp": "2025-07-31T12:34:56Z",
            "metadata": {
                "product": "Widget Pro",
                "campaign": "summer-sale"
            }
        },
        {
            "userId": "user_123",
            "type": "purchase",
            "value": 99.90,
            "timestamp": "2025-07-31T12:22:56Z",
            "metadata": {
                "product": "Widget Pro",
                "campaign": "summer-sale"
            }
        },
        {
            "userId": "user_123",
            "type": "purchase",
            "value": 99.90,
            "timestamp": "2025-07-31T11:55:56Z",
            "metadata": {
                "product": "Widget Pro",
                "campaign": "summer-sale"
            }
        },
        {
            "userId": "user_123",
            "type": "purchase",
            "value": 19.90,
            "timestamp": "2025-07-31T01:55:56Z",
            "metadata": {
                "product": "Widget Pro",
                "campaign": "summer-sale"
            }
        }
    ]} give me insight on this data and please format it into one paragraph of text`
                }]
        }],
        store: true,
    });


    return res.json(response);
};

router.post("/", Create);

