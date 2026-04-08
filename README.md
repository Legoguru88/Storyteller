# Storyteller

A branching storytelling app built with Next.js and Groq.

## Features

- Select a story theme from the landing page.
- Generate an opening paragraph with two branching options.
- Continue the story by picking one of the two choices on each turn.
- Use the Groq API when configured, with a local fallback generator for setup and demos.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local env file:

   ```bash
   cp .env.example .env.local
   ```

3. Add your Groq API key to `.env.local`.

4. Start the dev server:

   ```bash
   npm run dev
   ```
