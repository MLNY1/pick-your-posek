import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';
import { RABBIS } from '@/lib/rabbis';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  const { question, category } = await req.json();

  if (!question || question.trim().length < 5) {
    return NextResponse.json({ error: 'Question too short' }, { status: 400 });
  }

  const userContent = category
    ? `The question concerns the area of ${category}. The question is: ${question}`
    : `The question is: ${question}`;

  // Generate all five psaks in parallel
  const results = await Promise.all(
    RABBIS.map(async (rabbi) => {
      const message = await anthropic.messages.create({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 350,
        system: rabbi.systemPrompt,
        messages: [
          {
            role: 'user',
            content: `Please provide your halachic ruling on the following question. Address the questioner directly. ${userContent}`,
          },
        ],
      });

      const text =
        message.content[0].type === 'text' ? message.content[0].text : '';

      return { rabbiId: rabbi.id, psak: text };
    })
  );

  return NextResponse.json({ psaks: results });
}
