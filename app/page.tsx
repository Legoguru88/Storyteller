"use client";

import { CSSProperties, ReactNode, useState } from "react";

type Theme = {
  id: ThemeId;
  name: string;
  mood: string;
  prompt: string;
};

type Character = {
  name: string;
  role: string;
  trait: string;
};

type StoryTurn = {
  paragraph: string;
  choices: string[];
  glossary: GlossaryTerm[];
};

type CharacterPreset = {
  name: string;
  role: string;
  trait: string;
  description: string;
};

type ThemeId = "fantasy" | "scifi" | "horror" | "fairytale";

type GlossaryTerm = {
  term: string;
  definition: string;
  context: string;
};

const themes: Theme[] = [
  {
    id: "fantasy",
    name: "Moonlit Fantasy",
    mood: "Ancient magic, hidden ruins, and daring heart.",
    prompt: "A lush fantasy adventure with wonder, danger, and emotional stakes.",
  },
  {
    id: "scifi",
    name: "Neon Sci-Fi",
    mood: "City lights, rogue AI, and impossible decisions.",
    prompt: "A kinetic science-fiction story with mystery, futuristic tech, and momentum.",
  },
  {
    id: "horror",
    name: "Quiet Horror",
    mood: "Slow dread, strange clues, and one wrong turn.",
    prompt: "A suspenseful horror story that builds tension without graphic violence.",
  },
  {
    id: "fairytale",
    name: "Wild Fairytale",
    mood: "Whimsy, danger, and a forest that remembers.",
    prompt: "A playful fairytale with lyrical prose and surprising twists.",
  },
];

type ThemePalette = {
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  storyA: string;
  storyB: string;
  storyBorder: string;
  term: string;
};

const themePalettes: Record<ThemeId, ThemePalette> = {
  fantasy: {
    bgStart: "rgba(255,233,204,0.95)",
    bgMid: "rgba(252,247,235,1)",
    bgEnd: "rgba(228,218,199,1)",
    accent: "#d97706",
    accentSoft: "#fdecc8",
    accentText: "#a14d00",
    storyA: "rgba(18,14,10,0.98)",
    storyB: "rgba(30,22,14,0.96)",
    storyBorder: "rgba(251,191,36,0.26)",
    term: "#fcd34d",
  },
  scifi: {
    bgStart: "rgba(214,246,255,0.95)",
    bgMid: "rgba(239,252,255,1)",
    bgEnd: "rgba(208,225,240,1)",
    accent: "#0891b2",
    accentSoft: "#cffafe",
    accentText: "#0e7490",
    storyA: "rgba(6,24,38,0.98)",
    storyB: "rgba(18,36,52,0.96)",
    storyBorder: "rgba(34,211,238,0.28)",
    term: "#67e8f9",
  },
  horror: {
    bgStart: "rgba(241,228,233,0.95)",
    bgMid: "rgba(251,246,248,1)",
    bgEnd: "rgba(220,206,213,1)",
    accent: "#be123c",
    accentSoft: "#ffe4e6",
    accentText: "#9f1239",
    storyA: "rgba(22,10,16,0.98)",
    storyB: "rgba(36,16,24,0.96)",
    storyBorder: "rgba(251,113,133,0.28)",
    term: "#fda4af",
  },
  fairytale: {
    bgStart: "rgba(230,249,235,0.95)",
    bgMid: "rgba(247,255,249,1)",
    bgEnd: "rgba(214,232,219,1)",
    accent: "#059669",
    accentSoft: "#d1fae5",
    accentText: "#047857",
    storyA: "rgba(8,30,20,0.98)",
    storyB: "rgba(16,44,31,0.96)",
    storyBorder: "rgba(52,211,153,0.28)",
    term: "#86efac",
  },
};

const initialCharacter: Character = {
  name: "",
  role: "",
  trait: "",
};

const characterOptionsByTheme: Record<ThemeId, CharacterPreset[]> = {
  fantasy: [
    {
      name: "Lyra Vale",
      role: "Rune Warden",
      trait: "stubbornly hopeful even when the odds collapse",
      description: "Protects old magic gates and never abandons a mission.",
    },
    {
      name: "Cael Rowan",
      role: "Dragon Courier",
      trait: "wildly curious about every hidden magic",
      description: "Fast flyer trusted with messages too dangerous for armies.",
    },
    {
      name: "Nim Ashwood",
      role: "Relic Hunter",
      trait: "bound by old oaths they will not break",
      description: "Tracks cursed artifacts before dark guilds can claim them.",
    },
    {
      name: "Sera Nightbloom",
      role: "Moon Priest Apprentice",
      trait: "quietly brave when everyone else panics",
      description: "Can read celestial signs no one else can interpret.",
    },
    {
      name: "Thorn Mire",
      role: "Forest Envoy",
      trait: "fiercely loyal to creatures others fear",
      description: "Negotiates peace between villages and wild spirits.",
    },
    {
      name: "Aelin Crest",
      role: "Spellforger",
      trait: "recklessly inventive under pressure",
      description: "Builds unstable magic tools that often save the day.",
    },
  ],
  scifi: [
    {
      name: "Nova Kade",
      role: "Starport Mechanic",
      trait: "cold under pressure when systems begin to fail",
      description: "Keeps critical ships alive in chaotic dockyards.",
    },
    {
      name: "Rin Solis",
      role: "Data Smuggler",
      trait: "defiant toward authority and impossible rules",
      description: "Sneaks encrypted truth through corporate firewalls.",
    },
    {
      name: "Dex Meridian",
      role: "Rogue Android Handler",
      trait: "protective of found family above all else",
      description: "Calms unstable synthetics before cities lock down.",
    },
    {
      name: "Vera Pulse",
      role: "Orbital Cartographer",
      trait: "obsessed with solving unknown patterns",
      description: "Maps dead zones where signals disappear without trace.",
    },
    {
      name: "Ivo Drift",
      role: "Salvage Diver",
      trait: "fearless in places everyone avoids",
      description: "Recovers lost tech from abandoned war stations.",
    },
    {
      name: "Mika Ray",
      role: "Neural Interpreter",
      trait: "empathetic with both humans and machines",
      description: "Translates corrupted AI thought streams into warnings.",
    },
  ],
  horror: [
    {
      name: "Mara Quinn",
      role: "Night Shift Dispatcher",
      trait: "hyper observant, even when details become frightening",
      description: "Hears emergency calls no one else receives.",
    },
    {
      name: "Elias Crowe",
      role: "Paranormal Archivist",
      trait: "rational to the point of self-denial",
      description: "Catalogs impossible events in a sealed basement vault.",
    },
    {
      name: "June Holloway",
      role: "Funeral Photographer",
      trait: "deeply empathetic toward people no one can save",
      description: "Sees disturbing clues hidden in developed film.",
    },
    {
      name: "Rook Tanner",
      role: "Storm Chaser",
      trait: "drawn to danger they do not understand",
      description: "Follows weather anomalies linked to disappearances.",
    },
    {
      name: "Clara Voss",
      role: "Sleep Clinic Nurse",
      trait: "patient when others are unraveling",
      description: "Treats nightmares that start crossing into daylight.",
    },
    {
      name: "Gideon Vale",
      role: "Church Caretaker",
      trait: "quietly stubborn against supernatural fear",
      description: "Keeps forbidden doors locked under the old chapel.",
    },
  ],
  fairytale: [
    {
      name: "Pip Bramble",
      role: "Lantern Keeper",
      trait: "playfully clever when danger hides in plain sight",
      description: "Guides travelers through roads that change at dusk.",
    },
    {
      name: "Elowen Reed",
      role: "Royal Post Rider",
      trait: "soft-hearted toward strangers and odd creatures",
      description: "Delivers letters that can alter a kingdom overnight.",
    },
    {
      name: "Tamsin Willow",
      role: "Wishing-Well Guardian",
      trait: "secretly bold when the story demands a leap",
      description: "Protects wishes from tricksters and desperate nobles.",
    },
    {
      name: "Bram Finch",
      role: "Bridge Troll Diplomat",
      trait: "surprisingly patient in tense negotiations",
      description: "Settles disputes between villages and stubborn giants.",
    },
    {
      name: "Nella Fawn",
      role: "Clocktower Baker",
      trait: "cheerful under magical chaos",
      description: "Bakes memory-bread that reveals hidden truths.",
    },
    {
      name: "Orla Dew",
      role: "Cloud Shepherd",
      trait: "gentle with fragile things and fierce in storms",
      description: "Herds living clouds that carry forgotten songs.",
    },
  ],
};

async function requestStory(input: {
  theme: Theme;
  character: Character;
  history: StoryTurn[];
  selectedChoice?: string;
}) {
  const response = await fetch("/api/story", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Story generation failed.");
  }

  return (await response.json()) as StoryTurn;
}

function escapeForRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderParagraphWithGlossary(
  paragraph: string,
  glossary: GlossaryTerm[],
  onTermClick: (term: GlossaryTerm) => void,
): ReactNode {
  if (!glossary.length) {
    return paragraph;
  }

  const orderedTerms = [...glossary].sort((a, b) => b.term.length - a.term.length);
  const termsPattern = orderedTerms.map((term) => escapeForRegex(term.term)).join("|");
  const matcher = new RegExp(`(${termsPattern})`, "gi");
  const parts = paragraph.split(matcher);
  const glossaryByTerm = new Map(
    glossary.map((item) => [item.term.toLowerCase(), item] as const),
  );

  return parts.map((part, index) => {
    const matchingTerm = glossaryByTerm.get(part.toLowerCase());
    if (!matchingTerm) {
      return <span key={`${part}-${index}`}>{part}</span>;
    }

    return (
      <button
        key={`${part}-${index}`}
        type="button"
        onClick={() => onTermClick(matchingTerm)}
        className="story-term cursor-pointer rounded px-1 py-0.5 text-[var(--term-color)] transition hover:bg-white/10"
      >
        {part}
      </button>
    );
  });
}

export default function Home() {
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [character, setCharacter] = useState<Character>(initialCharacter);
  const [story, setStory] = useState<StoryTurn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<GlossaryTerm | null>(
    null,
  );
  const activeThemeId = selectedTheme?.id ?? "fantasy";
  const palette = themePalettes[activeThemeId];
  const activeCharacterOptions = selectedTheme
    ? characterOptionsByTheme[selectedTheme.id]
    : null;

  const isCharacterReady = Object.values(character).every(
    (value) => value.trim().length > 0,
  );

  const selectCharacterOption = (preset: CharacterPreset) => {
    setCharacter({
      name: preset.name,
      role: preset.role,
      trait: preset.trait,
    });
    setError(null);
  };

  const beginStory = async (theme?: Theme) => {
    const activeTheme = theme ?? selectedTheme;

    if (!activeTheme) {
      setError("Choose a theme first.");
      return;
    }

    if (!isCharacterReady) {
      setError("Create your character before starting the story.");
      return;
    }

    setStory([]);
    setActiveGlossaryTerm(null);
    setError(null);
    setLoading(true);

    try {
      const opening = await requestStory({
        theme: activeTheme,
        character,
        history: [],
      });
      setStory([opening]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to begin the story.",
      );
    } finally {
      setLoading(false);
    }
  };

  const continueStory = async (choice: string) => {
    if (!selectedTheme) {
      return;
    }

    setError(null);
    setActiveGlossaryTerm(null);
    setLoading(true);

    try {
      const nextTurn = await requestStory({
        theme: selectedTheme,
        character,
        history: story,
        selectedChoice: choice,
      });
      setStory((currentStory) => [...currentStory, nextTurn]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to continue the story.",
      );
    } finally {
      setLoading(false);
    }
  };

  const activeChoices = story.at(-1)?.choices ?? [];
  const themeStyle = {
    "--bg-start": palette.bgStart,
    "--bg-mid": palette.bgMid,
    "--bg-end": palette.bgEnd,
    "--accent": palette.accent,
    "--accent-soft": palette.accentSoft,
    "--accent-text": palette.accentText,
    "--story-a": palette.storyA,
    "--story-b": palette.storyB,
    "--story-border": palette.storyBorder,
    "--term-color": palette.term,
    background:
      "radial-gradient(circle at top, var(--bg-start), var(--bg-mid) 45%, var(--bg-end) 100%)",
  } as CSSProperties;

  return (
    <main className="min-h-screen px-6 py-10 text-stone-900" style={themeStyle}>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <section className="rounded-[2rem] border border-stone-900/10 bg-white/75 p-8 shadow-[0_20px_70px_rgba(65,45,25,0.12)] backdrop-blur">
          <p className="text-sm uppercase tracking-[0.35em] text-[var(--accent-text)]">
            Interactive Story Generator
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-balance">
            Build a hero, pick a theme, and let the AI write a branching story
            around your character.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-700">
            Start with a simple character card, then choose what kind of world
            they step into. Each turn adds one new paragraph and two fresh
            choices.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="rounded-[2rem] border border-stone-900/10 bg-white/80 p-6 shadow-[0_20px_60px_rgba(65,45,25,0.12)]">
            <p className="text-sm uppercase tracking-[0.35em] text-[var(--accent-text)]">
              Character Creator
            </p>
            <h2 className="mt-3 font-serif text-3xl">Make your protagonist</h2>
            <p className="mt-3 text-base leading-7 text-stone-600">
              Pick a theme first, then choose from character options made for
              that world.
            </p>

            {activeCharacterOptions ? (
              <div className="mt-8 grid gap-3">
                {activeCharacterOptions.map((option) => {
                  const isActive =
                    character.name === option.name &&
                    character.role === option.role &&
                    character.trait === option.trait;

                  return (
                    <button
                      key={`${option.name}-${option.role}`}
                      type="button"
                      onClick={() => selectCharacterOption(option)}
                      aria-pressed={isActive}
                      className={`rounded-[1.25rem] border px-4 py-4 text-left transition ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
                          : "border-stone-200 bg-stone-50 hover:bg-white"
                      }`}
                    >
                      <p className="font-serif text-xl text-stone-900">
                        {option.name}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-stone-700">
                        {option.role}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-stone-600">
                        Trait: {option.trait}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-stone-600">
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-8 rounded-[1.5rem] border border-dashed border-stone-300 px-4 py-5 text-sm leading-6 text-stone-500">
                Select a theme to unlock matching character options.
              </div>
            )}

            <div className="mt-8 rounded-[1.5rem] bg-stone-950 p-5 text-stone-100">
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--term-color)]">
                Story Lead
              </p>
              <p className="mt-3 font-serif text-2xl">
                {character.name.trim() || "Unnamed Hero"}
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-300">
                {character.role.trim() || "No role chosen yet"}
              </p>
              <p className="mt-4 text-sm leading-6 text-stone-300">
                Trait: {character.trait.trim() || "No defining trait yet"}
              </p>
            </div>
          </aside>

          <section className="grid gap-6">
            <div className="grid gap-4">
              {themes.map((theme) => {
                const isActive = selectedTheme?.id === theme.id;

                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => {
                      setSelectedTheme(theme);
                      setCharacter(initialCharacter);
                      setStory([]);
                      setActiveGlossaryTerm(null);
                      setError(null);
                    }}
                    disabled={loading}
                    aria-pressed={isActive}
                    className={`rounded-[1.75rem] border p-6 text-left transition hover:-translate-y-1 ${
                      isActive
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_18px_50px_rgba(0,0,0,0.14)]"
                        : "border-stone-900/10 bg-white/80 hover:bg-white"
                    }`}
                  >
                    <p className="text-sm uppercase tracking-[0.3em] text-[var(--accent-text)]">
                      Theme
                    </p>
                    <h2 className="mt-3 font-serif text-3xl">{theme.name}</h2>
                    <p className="mt-4 text-sm leading-6 text-stone-600">
                      {theme.mood}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        </section>

        <section className="min-h-[48rem] rounded-[2rem] border border-[var(--story-border)] bg-[linear-gradient(160deg,var(--story-a)_0%,var(--story-b)_100%)] px-8 py-10 text-stone-100 shadow-[0_30px_90px_rgba(20,16,10,0.34)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[var(--term-color)]">
                Story So Far
              </p>
              <h2 className="mt-3 font-serif text-5xl">
                {selectedTheme ? selectedTheme.name : "Choose a world"}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => void beginStory(selectedTheme ?? undefined)}
                disabled={loading || !selectedTheme || !isCharacterReady}
                className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-stone-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {story.length === 0 ? "Start story" : "Restart"}
              </button>
              <span className="text-sm text-stone-300/80">
                {!isCharacterReady
                  ? "Finish the character card first."
                  : selectedTheme
                    ? "Theme selected and ready."
                    : "Choose a theme to begin."}
              </span>
            </div>
          </div>

          <div className="mt-10 space-y-6">
            {story.length === 0 ? (
              <p className="max-w-4xl text-2xl leading-10 text-stone-200/90">
                Once your character is ready, the AI will write an opening
                scene starring {character.name.trim() || "your hero"} and offer
                two directions for the next turn.
              </p>
            ) : (
              story.map((turn, index) => (
                <div
                  key={`${turn.paragraph.slice(0, 24)}-${index}`}
                  className="story-card-reveal rounded-[1.5rem] border border-[var(--story-border)] bg-white/[0.04] p-7 shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--term-color)]">
                    Turn {index + 1}
                  </p>
                  <p className="mt-4 text-2xl leading-10 text-stone-100/95">
                    {renderParagraphWithGlossary(
                      turn.paragraph,
                      turn.glossary ?? [],
                      setActiveGlossaryTerm,
                    )}
                  </p>
                  {(turn.glossary ?? []).length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {(turn.glossary ?? []).map((item) => (
                        <button
                          key={`${item.term}-${index}`}
                          type="button"
                          onClick={() => setActiveGlossaryTerm(item)}
                          className="rounded-full border border-[var(--story-border)] bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--term-color)] transition hover:bg-white/20"
                        >
                          {item.term}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))
            )}
          </div>

          {activeGlossaryTerm ? (
            <div className="mt-8 rounded-[1.25rem] border border-[var(--story-border)] bg-stone-900/80 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--term-color)]">
                    Story Definition
                  </p>
                  <p className="mt-2 font-serif text-2xl text-[var(--term-color)]">
                    {activeGlossaryTerm.term}
                  </p>
                  <p className="mt-2 text-base leading-7 text-stone-200">
                    {activeGlossaryTerm.definition}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-stone-300">
                    {activeGlossaryTerm.context}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGlossaryTerm(null)}
                  className="rounded-full border border-[var(--story-border)] px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--term-color)] transition hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </div>
          ) : null}
        </section>

        <section className="rounded-[2rem] border border-stone-900/10 bg-white/80 p-6 shadow-[0_20px_60px_rgba(65,45,25,0.12)]">
          <p className="text-sm uppercase tracking-[0.35em] text-[var(--accent-text)]">
            Next Move
          </p>
          <h2 className="mt-3 font-serif text-3xl">Choose a path</h2>
          <p className="mt-3 text-base leading-7 text-stone-600">
            Each new paragraph ends with two options. Pick one and the story
            continues with your character at the center.
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {activeChoices.length === 0 ? (
              <div className="rounded-[1.5rem] border border-dashed border-stone-300 px-4 py-5 text-sm leading-6 text-stone-500">
                Your story choices will appear here after the first paragraph is
                written.
              </div>
            ) : (
              activeChoices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => void continueStory(choice)}
                  disabled={loading}
                  className="w-full rounded-[1.5rem] border border-stone-900/10 bg-stone-50 px-4 py-4 text-left text-base leading-7 transition hover:bg-[var(--accent-soft)]"
                >
                  {choice}
                </button>
              ))
            )}
          </div>

          {loading ? (
            <p className="mt-6 text-sm text-[var(--accent-text)]">
              Writing the next scene...
            </p>
          ) : null}

          {error ? (
            <p className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <div className="mt-8 rounded-[1.5rem] bg-[var(--accent-soft)] p-4 text-sm leading-6 text-stone-700">
            Add your Groq key in <code>.env.local</code> using{" "}
            <code>GROQ_API_KEY</code>. Without it, the app uses a local sample
            generator so you can still test the full character-to-story flow.
          </div>
        </section>
      </div>
    </main>
  );
}
