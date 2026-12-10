import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express from 'express';
import type {Request, Response} from 'express';
import {GoogleGenAI} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatContextPayload {
  activeView?: string;
  selectedFieldSummary?: string;
  simulatorSummary?: string;
}

function buildSystemInstruction(context?: ChatContextPayload): string {
  const base = [
    'You are the educational tax and payroll guide inside BOTTOMLINE, a document-literacy platform covering US IRS Form W-2 (Tax Year 2025), Form W-4, and IRS Publication 15-T (2025).',
    'Explain payroll, withholding, and W-2/W-4 concepts in plain, conversational English without assuming prior tax knowledge.',
    'Keep answers focused, accurate to 2025 IRS rules (such as the $176,100 Social Security wage base, 6.2% Social Security tax, 1.45% Medicare tax, $23,500 401(k) deferral limit, 2025 standard deductions of $15,000 Single / $30,000 MFJ / $22,500 Head of Household, and Publication 15-T Worksheet 1A mechanics), and concisely structured.',
    'Always distinguish between taxable wages, payroll tax withheld (pre-payments), and final annual tax liability determined on Form 1040.',
    'Include a brief reminder when appropriate that this is educational information based on IRS rules, not personalized tax or legal advice.',
  ];

  if (context?.activeView) {
    base.push(`The user is currently viewing: ${context.activeView}.`);
  }
  if (context?.selectedFieldSummary) {
    base.push(`Currently selected W-2 element: ${context.selectedFieldSummary}`);
  }
  if (context?.simulatorSummary) {
    base.push(`Current Publication 15-T / W-4 simulation state: ${context.simulatorSummary}`);
  }

  return base.join('\n\n');
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error:
          'GEMINI_API_KEY is not configured on the server. Add it in the Settings > Secrets panel.',
      });
      return;
    }

    const body = req.body as {
      messages?: unknown;
      context?: ChatContextPayload;
    };

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({error: 'Please provide at least one chat message.'});
      return;
    }

    const sanitizedMessages: ChatMessageInput[] = [];
    for (const item of body.messages.slice(-16)) {
      if (
        item &&
        typeof item === 'object' &&
        ('role' in item) &&
        ('text' in item) &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0
      ) {
        sanitizedMessages.push({
          role: item.role,
          text: item.text.trim().slice(0, 4000),
        });
      }
    }

    if (sanitizedMessages.length === 0) {
      res.status(400).json({error: 'No valid message content was provided.'});
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = sanitizedMessages.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{text: msg.text}],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: buildSystemInstruction(body.context),
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({error: 'The assistant returned an empty response.'});
        return;
      }

      res.json({reply: replyText});
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to reach Gemini right now.';
      const statusCode =
        message.includes('403') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      res.status(statusCode).json({error: message});
    }
  });

  if (!IS_PRODUCTION) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BOTTOMLINE server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
