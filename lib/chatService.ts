import {GoogleGenAI} from '@google/genai';

export interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

export interface ChatContextPayload {
  activeView?: string;
  selectedFieldSummary?: string;
  simulatorSummary?: string;
}

export interface ChatServiceResult {
  status: number;
  body: {reply: string} | {error: string};
}

export function buildSystemInstruction(context?: ChatContextPayload): string {
  const base = [
    'You are the educational tax and payroll guide inside BOTTOMLINE, a document-literacy platform covering US IRS Form W-2 (2027 guidelines, including OBBBA Box 12 codes TP, TT, TA and Box 14a/14b), 2027 US IRS Form 1099-NEC (Nonemployee Compensation, Boxes 1a–1d, 2–7), 2027 Form W-4, and 2027 IRS Publication 15-T.',
    'Explain payroll, withholding, self-employment tax, and W-2/1099-NEC/W-4 concepts in plain, conversational English without assuming prior tax knowledge.',
    'Keep answers focused, accurate to official 2027 IRS rules (Rev. Proc. 2026-35): $192,300 Social Security wage base (6.2% employee W-2 up to $11,922.60 max; 12.4% OASDI + 2.9% Medicare = 15.3% Schedule SE on 92.35% net SE profit), $25,500 401(k) elective deferral limit, 2027 standard deductions ($16,600 Single / $33,200 MFJ / $24,925 Head of Household), $2,200 Child Tax Credit per child under 17, 2027 Form 1099-NEC $2,100 reporting threshold (indexed from $2,000 OBBBA 2026 baseline), Boxes 1b/1d tips & overtime subsets included inside Box 1a, 24% backup withholding (Box 4), Schedule C business deductions, 20% Sec. 199A QBI deduction, Form 1099-K distinction for payment cards, and 2027 Publication 15-T Worksheet 1A mechanics.',
    'Always distinguish between taxable wages/receipts, tax withheld (pre-payments), and final annual tax liability determined on Form 1040.',
    'Include a brief reminder when appropriate that this is educational information based on IRS rules, not personalized tax or legal advice.',
  ];

  if (context?.activeView) {
    base.push(`The user is currently viewing: ${context.activeView}.`);
  }
  if (context?.selectedFieldSummary) {
    base.push(`Currently selected document context: ${context.selectedFieldSummary}`);
  }
  if (context?.simulatorSummary) {
    base.push(`Current Publication 15-T / W-4 simulation state: ${context.simulatorSummary}`);
  }

  return base.join('\n\n');
}

export async function generateTaxAssistantReply(
  rawBody: unknown
): Promise<ChatServiceResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      status: 500,
      body: {
        error:
          'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY to your environment variables (Vercel Project Settings or Secrets panel).',
      },
    };
  }

  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as {
    messages?: unknown;
    context?: ChatContextPayload;
  };

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return {
      status: 400,
      body: {error: 'Please provide at least one chat message.'},
    };
  }

  const sanitizedMessages: ChatMessageInput[] = [];
  for (const item of body.messages.slice(-16)) {
    if (
      item &&
      typeof item === 'object' &&
      'role' in item &&
      'text' in item &&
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
    return {
      status: 400,
      body: {error: 'No valid message content was provided.'},
    };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'bottomline-tax-guide',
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
      return {
        status: 502,
        body: {error: 'The assistant returned an empty response.'},
      };
    }

    return {
      status: 200,
      body: {reply: replyText},
    };
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Unable to reach Gemini right now.';
    const status =
      message.includes('403') || message.includes('PERMISSION_DENIED')
        ? 403
        : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;
    return {
      status,
      body: {error: message},
    };
  }
}
