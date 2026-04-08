import { NextResponse } from "next/server";
import Groq from "groq-sdk";

type Theme = {
  id: string;
  name: string;
  mood: string;
  prompt: string;
};

type Character = {
  name: string;
  role: string;
  trait: string;
};

type GlossaryTerm = {
  term: string;
  definition: string;
  context: string;
};

type StoryTurn = {
  paragraph: string;
  choices: string[];
  glossary: GlossaryTerm[];
};

type StoryRequest = {
  theme: Theme;
  character: Character;
  history: StoryTurn[];
  selectedChoice?: string;
};

const groq = process.env.GROQ_API_KEY
  ? new Groq({ apiKey: process.env.GROQ_API_KEY })
  : null;

function buildPrompt({ theme, character, history, selectedChoice }: StoryRequest) {
  const storySoFar = history
    .map(
      (turn, index) =>
        `Turn ${index + 1} paragraph: ${turn.paragraph}\nChoices offered: ${turn.choices.join(
          " | ",
        )}\nGlossary terms: ${(turn.glossary ?? [])
          .map(
            (item) =>
              `${item.term} (${item.definition}; context: ${item.context})`,
          )
          .join(" | ")}`,
    )
    .join("\n\n");

  return [
    "You are an interactive fiction writer.",
    `Theme: ${theme.name}.`,
    `Style brief: ${theme.prompt}`,
    `Main character name: ${character.name}.`,
    `Main character role: ${character.role}.`,
    `Main character defining trait: ${character.trait}.`,
    "Make the character the clear protagonist of the paragraph.",
    "Write exactly one vivid paragraph between 70 and 110 words.",
    "Then provide exactly two concise branching choices.",
    "Include 1 to 3 custom world terms that appear in the paragraph.",
    "Each custom term must be in PascalCase like Moonforged.",
    "For each custom term, provide a short definition and a clear story context sentence.",
    "Return only valid JSON with this shape:",
    '{"paragraph":"...","choices":["option 1","option 2"],"glossary":[{"term":"Moonforged","definition":"forged using moonfire metal","context":"The hero carries it because ordinary steel breaks near cursed gates."}]}',
    "Avoid markdown, code fences, and extra keys.",
    selectedChoice
      ? `The user picked this option for the next turn: ${selectedChoice}`
      : "This is the first turn, so introduce the setting and central tension.",
    storySoFar ? `Story so far:\n${storySoFar}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function createFallbackTurn({
  theme,
  character,
  history,
  selectedChoice,
}: StoryRequest): StoryTurn {
  const opening = `${character.name}, a ${character.role.toLowerCase()} known for being ${character.trait.toLowerCase()}, stepped into the pull of ${theme.name.toLowerCase()} just as the world began to shift. The first sign of trouble arrived not with a scream, but with a Moonforged charm etched with an AetherScript warning at the edge of the road, as if the land had chosen this exact moment to test who ${character.name} would become. Even the air felt watchful, waiting to see whether curiosity or caution would lead the way.`;

  if (history.length === 0) {
    return {
      paragraph: opening,
      choices: [
        `Have ${character.name} follow the stranger before the trail disappears.`,
        `Send ${character.name} toward the strange light alone.`,
      ],
      glossary: [
        {
          term: "Moonforged",
          definition: "crafted with rare metal tempered under moonlight rituals",
          context:
            "Moonforged objects stay stable around unstable magic, which is why this warning charm still works.",
        },
        {
          term: "AetherScript",
          definition:
            "an arcane writing system used for warnings, oaths, and sealed laws",
          context:
            "AetherScript markings usually appear where old powers are trying to control who may pass.",
        },
      ],
    };
  }

  return {
    paragraph: `The decision to "${selectedChoice}" changed the rhythm of the journey at once, and ${character.name}'s ${character.trait.toLowerCase()} nature made retreat feel impossible. Doors that had seemed sealed began to crack open, revealing a deeper secret hidden inside ${theme.mood.toLowerCase()}. A WardenSigil flared along the stone as a Riftlantern flickered to life nearby, and someone unseen was clearly adjusting their plans in response to ${character.name}'s move.`,
    choices: [
      `Let ${character.name} press forward and confront whatever is watching.`,
      `Have ${character.name} pull back, gather clues, and rethink the danger.`,
    ],
    glossary: [
      {
        term: "WardenSigil",
        definition: "a protection mark that activates when forbidden doors shift",
        context:
          "When a WardenSigil lights up, it means the environment has started reacting to the hero's choices.",
      },
      {
        term: "Riftlantern",
        definition: "a lamp that reveals hidden fractures between safe paths",
        context:
          "A Riftlantern helps distinguish real exits from deceptive paths before danger fully appears.",
      },
    ],
  };
}

function parseStoryResponse(content: string | null | undefined): StoryTurn | null {
  if (!content) {
    return null;
  }

  try {
    const parsed = JSON.parse(content) as Partial<StoryTurn>;
    const glossary =
      Array.isArray(parsed.glossary) && parsed.glossary.length > 0
        ? parsed.glossary
            .map((item) => {
              if (
                item &&
                typeof item === "object" &&
                "term" in item &&
                "definition" in item &&
                typeof item.term === "string" &&
                typeof item.definition === "string"
              ) {
                return {
                  term: item.term.trim(),
                  definition: item.definition.trim(),
                  context: item.context.trim(),
                };
              }
              return null;
            })
            .filter(
              (item): item is GlossaryTerm =>
                Boolean(item?.term) &&
                Boolean(item?.definition) &&
                Boolean(item?.context),
            )
            .slice(0, 3)
        : [];

    if (
      typeof parsed.paragraph === "string" &&
      Array.isArray(parsed.choices) &&
      parsed.choices.length === 2 &&
      parsed.choices.every((choice) => typeof choice === "string")
    ) {
      return {
        paragraph: parsed.paragraph.trim(),
        choices: parsed.choices.map((choice) => choice.trim()),
        glossary,
      };
    }
  } catch {
    return null;
  }

  return null;
}

export async function POST(request: Request) {
  const body = (await request.json()) as StoryRequest;

  if (
    !body?.theme ||
    !body?.character ||
    !body.character.name?.trim() ||
    !body.character.role?.trim() ||
    !body.character.trait?.trim() ||
    !Array.isArray(body?.history)
  ) {
    return NextResponse.json(
      { error: "Invalid story request." },
      { status: 400 },
    );
  }

  if (!groq) {
    return NextResponse.json(createFallbackTurn(body));
  }

  try {
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
      temperature: 0.9,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You write elegant interactive fiction and always respond with valid JSON.",
        },
        {
          role: "user",
          content: buildPrompt(body),
        },
      ],
    });

    const parsed = parseStoryResponse(completion.choices[0]?.message?.content);

    if (!parsed) {
      return NextResponse.json(createFallbackTurn(body));
    }

    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json(createFallbackTurn(body));
  }
}
