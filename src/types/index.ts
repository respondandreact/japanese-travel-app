export type Difficulty = 1 | 2 | 3

export type CategoryId =
  | 'greetings'
  | 'restaurant'
  | 'train'
  | 'hotel'
  | 'shopping'
  | 'emergencies'

export interface Phrase {
  id: string
  english: string
  japanese: string       // kanji/kana
  romaji: string         // standard romanization
  audioPhonetic: string  // syllable-stress guide, e.g. "oh-HIGH-oh goh-ZAI-mahss"
  difficulty: Difficulty
  notes?: string
}

export interface Lesson {
  id: CategoryId
  category: string       // display name
  description: string
  phrases: Phrase[]
}

// ── Dialogue types ────────────────────────────────────────────────────────────

export type DialogueSpeaker = 'npc' | 'user'

/** A single line delivered by the NPC — no choices. */
export interface DialogueNPCLine {
  speaker: 'npc'
  japanese: string
  romaji: string
  english: string
}

/** A turn where the user picks the correct response from 3 options. */
export interface DialogueUserTurn {
  speaker: 'user'
  /** The correct option */
  correct: {
    japanese: string
    romaji: string
    english: string
  }
  /** Two plausible but wrong options */
  distractors: [
    { japanese: string; romaji: string; english: string },
    { japanese: string; romaji: string; english: string },
  ]
}

export type DialogueLine = DialogueNPCLine | DialogueUserTurn

export interface Dialogue {
  id: string
  title: string
  scenario: string          // one-sentence scene-setter
  setting: string           // e.g. "A ramen restaurant in Shinjuku"
  emoji: string
  culturalNote: string      // shown after completion
  lines: DialogueLine[]     // alternates NPC → User → NPC → ...
}
