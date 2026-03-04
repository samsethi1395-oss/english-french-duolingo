import Anthropic from '@anthropic-ai/sdk';

// Server-only — never import from client components
if (typeof window !== 'undefined') {
  throw new Error('anthropic.ts must only be imported server-side');
}

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});
