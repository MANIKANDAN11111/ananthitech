
'use server';

import { aiPoweredInitialResponse } from '@/ai/flows/ai-powered-initial-response';

export async function submitInquiryAndGetAIResponse(
  inquiry: string
): Promise<{ response?: string; error?: string }> {
  if (!inquiry || inquiry.length < 10) {
    return {
      error:
        'Invalid inquiry. Please ensure your message is at least 10 characters long.',
    };
  }

  try {
    const aiResult = await aiPoweredInitialResponse({ inquiry });
    return { response: aiResult.response };
  } catch (error) {
    console.error('AI response error:', error);
    return {
      error:
        'Your message was sent, but we encountered an issue with our AI assistant. We will get back to you shortly.',
    };
  }
}
