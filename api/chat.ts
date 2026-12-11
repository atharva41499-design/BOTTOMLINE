import {generateTaxAssistantReply} from '../lib/chatService.ts';

export async function POST(request: Request): Promise<Response> {
  try {
    const rawBody = await request.json();
    const result = await generateTaxAssistantReply(rawBody);
    return Response.json(result.body, {status: result.status});
  } catch {
    return Response.json(
      {error: 'Invalid JSON payload provided to /api/chat.'},
      {status: 400}
    );
  }
}

export async function GET(): Promise<Response> {
  return Response.json({ok: true, endpoint: '/api/chat'});
}
