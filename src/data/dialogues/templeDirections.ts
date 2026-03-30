import type { Dialogue } from '../../types'

export const templeDirections: Dialogue = {
  id: 'temple-directions',
  title: 'Asking Directions to a Temple',
  scenario: 'You\'ve just exited Gion-Shijo station in Kyoto and want to find Kiyomizudera temple. You approach a local.',
  setting: 'Street corner near Gion-Shijo station, Kyoto',
  emoji: '⛩️',
  culturalNote: `When asking a stranger for directions in Japan, always start with "すみません" (sumimasen) — interrupting someone without it can seem rude. Most Japanese people are genuinely happy to help lost tourists, and many will go out of their way to guide you. If someone looks panicked or speaks no English, they may say "わかりません" or just bow apologetically — don't push, just find another person. Kyoto has an older grid address system that can be confusing — intersections (交差点, kousaten) and landmarks are more reliable than street names. Kiyomizudera requires a gentle uphill walk through the Higashiyama tourist district. The temple grounds charge a small entry fee (¥500). Remove hats when entering temple buildings.`,
  lines: [
    {
      speaker: 'user',
      correct: {
        japanese: 'すみません、清水寺はどこですか？',
        romaji: 'Sumimasen, Kiyomizudera wa doko desu ka?',
        english: 'Excuse me, where is Kiyomizudera?',
      },
      distractors: [
        {
          japanese: '清水寺に行きたいです',
          romaji: 'Kiyomizudera ni ikitai desu',
          english: 'I want to go to Kiyomizudera. [A statement, not a question — doesn\'t invite directions]',
        },
        {
          japanese: 'こんにちは、清水寺ですか？',
          romaji: 'Konnichiwa, Kiyomizudera desu ka?',
          english: 'Hello, Kiyomizudera? [Confusingly phrased — could mean "Are you Kiyomizudera?"]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'ああ、清水寺ですね。この道をまっすぐ行って、最初の交差点を右に曲がってください。',
      romaji: 'Aa, Kiyomizudera desu ne. Kono michi wo massugu itte, saisho no kousaten wo migi ni magatte kudasai.',
      english: 'Ah, Kiyomizudera! Go straight down this street and turn right at the first intersection.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'まっすぐ行って、右ですね。ありがとうございます',
        romaji: 'Massugu itte, migi desu ne. Arigatou gozaimasu',
        english: 'Straight ahead, then right. Thank you very much.',
      },
      distractors: [
        {
          japanese: '左ですか？',
          romaji: 'Hidari desu ka?',
          english: 'Left? [The person said right — confirming the wrong direction]',
        },
        {
          japanese: 'わかりません',
          romaji: 'Wakarimasen',
          english: 'I don\'t understand. [The direction was clear — saying this would waste their help]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'そうです。そこから坂を上って10分くらい歩きます。少し遠いですよ。',
      romaji: 'Sou desu. Soko kara saka wo nobotte juppun kurai arukimasu. Sukoshi tooi desu yo.',
      english: 'That\'s right. From there you walk uphill for about 10 minutes. It\'s a bit far.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: '10分ですか。わかりました。バスはありますか？',
        romaji: 'Juppun desu ka. Wakarimashita. Basu wa arimasu ka?',
        english: '10 minutes. I see. Is there a bus?',
      },
      distractors: [
        {
          japanese: '遠すぎます',
          romaji: 'Tousugimasu',
          english: 'That\'s too far. [Complaining to a stranger who\'s helping you is impolite]',
        },
        {
          japanese: 'タクシーを呼んでください',
          romaji: 'Takushii wo yonde kudasai',
          english: 'Please call me a taxi. [Asking a random person on the street to call a taxi is a big imposition]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'はい、100系統のバスが近くに止まりますよ。でも、歩く方が景色がきれいです。産寧坂を通るといいですよ。',
      romaji: 'Hai, hyaku keitou no basu ga chikaku ni tomarimasu yo. Demo, aruku hou ga keshiki ga kirei desu. Sanneizaka wo tooru to ii desu yo.',
      english: 'Yes, the 100 bus stops nearby. But the walk is beautiful — you should go through Sanneizaka.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: '産寧坂ですね。ありがとうございます。とても親切ですね',
        romaji: 'Sanneizaka desu ne. Arigatou gozaimasu. Totemo shinsetsu desu ne',
        english: 'Sanneizaka. Thank you very much. You\'re very kind.',
      },
      distractors: [
        {
          japanese: '産寧坂はどこですか？',
          romaji: 'Sanneizaka wa doko desu ka?',
          english: 'Where is Sanneizaka? [The person just said to walk through it to get there — you\'ll see it]',
        },
        {
          japanese: 'バスの方がいいです',
          romaji: 'Basu no hou ga ii desu',
          english: 'The bus is better. [Dismissing the local\'s thoughtful recommendation is rude]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'いいえ。楽しんでください！',
      romaji: 'Iie. Tanoshinde kudasai!',
      english: 'Not at all. Enjoy yourself!',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'ありがとうございました！',
        romaji: 'Arigatou gozaimashita!',
        english: 'Thank you so much! (past tense — used when parting after receiving help)',
      },
      distractors: [
        {
          japanese: 'どういたしまして',
          romaji: 'Dou itashimashite',
          english: 'You\'re welcome. [That\'s what they say — not you]',
        },
        {
          japanese: 'またね',
          romaji: 'Mata ne',
          english: 'See you later. [Too casual for a stranger you just met]',
        },
      ],
    },
  ],
}
