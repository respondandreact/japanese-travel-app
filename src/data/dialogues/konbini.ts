import type { Dialogue } from '../../types'

export const konbini: Dialogue = {
  id: 'konbini',
  title: 'Shopping at a Konbini',
  scenario: 'You stop at a Family Mart to grab an onigiri, a coffee, and some cash from the ATM. The cashier is quick and efficient.',
  setting: 'Family Mart convenience store, anywhere in Japan',
  emoji: '🏪',
  culturalNote: `Japanese convenience stores (コンビニ, konbini) are genuinely exceptional — you can pay bills, print documents, buy concert tickets, send packages, and eat well, all at 3am. The cashier will speak quickly in a practiced script. Key phrases to recognize: "ポイントカードはお持ちですか？" (do you have a points card?), "温めますか？" (shall I heat it up?), "袋はご利用ですか？" (do you need a bag?). You don't need to respond with full sentences — "はい" or "いいえ" is perfectly fine. Payment goes on the small tray on the counter — place your cash or tap your card/Suica there. ATMs at 7-Eleven, Lawson, and Family Mart accept international cards. Many konbini ATMs have an English mode.`,
  lines: [
    {
      speaker: 'npc',
      japanese: 'いらっしゃいませ！',
      romaji: 'Irasshaimase!',
      english: 'Welcome!',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'すみません、ATMはどこですか？',
        romaji: 'Sumimasen, ATM wa doko desu ka?',
        english: 'Excuse me, where is the ATM?',
      },
      distractors: [
        {
          japanese: 'お金をください',
          romaji: 'Okane wo kudasai',
          english: 'Give me money, please. [You\'d be asking the staff for cash — use the ATM]',
        },
        {
          japanese: 'カードは使えますか？',
          romaji: 'Kaado wa tsukaemasu ka?',
          english: 'Can I use a card? [Relevant at checkout, but you asked about the ATM first]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'ATMはあちらの奥にございます。',
      romaji: 'ATM wa achira no oku ni gozaimasu.',
      english: 'The ATM is in the back over there.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'ありがとうございます',
        romaji: 'Arigatou gozaimasu',
        english: 'Thank you.',
      },
      distractors: [
        {
          japanese: '奥はどこですか？',
          romaji: 'Oku wa doko desu ka?',
          english: 'Where is the back? [They pointed — just say thanks and look]',
        },
        {
          japanese: 'いいえ、大丈夫です',
          romaji: 'Iie, daijoubu desu',
          english: 'No, I\'m fine. [You asked for help and then refused it]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: '(Later at checkout) ポイントカードはお持ちですか？',
      romaji: '(Ato de) Pointo kaado wa omochi desu ka?',
      english: '(Later, at checkout) Do you have a points card?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'いいえ、持っていません',
        romaji: 'Iie, motte imasen',
        english: 'No, I don\'t have one.',
      },
      distractors: [
        {
          japanese: 'カードは要りません',
          romaji: 'Kaado wa irimasen',
          english: 'I don\'t need a card. [Slightly rude phrasing — it implies they shouldn\'t have asked]',
        },
        {
          japanese: 'ポイントカードをください',
          romaji: 'Pointo kaado wo kudasai',
          english: 'Please give me a points card. [You\'d then need to register — not practical mid-checkout]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'このおにぎり、温めますか？',
      romaji: 'Kono onigiri, atatamemasu ka?',
      english: 'Shall I heat up this onigiri?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'はい、お願いします',
        romaji: 'Hai, onegaishimasu',
        english: 'Yes, please.',
      },
      distractors: [
        {
          japanese: 'いいえ、冷たいままで大丈夫です',
          romaji: 'Iie, tsumetai mama de daijoubu desu',
          english: 'No, cold is fine. [Correct if you don\'t want it heated — but in this scenario you want it warm]',
        },
        {
          japanese: '電子レンジはどこですか？',
          romaji: 'Denshi renji wa doko desu ka?',
          english: 'Where is the microwave? [They\'re offering to do it for you — you don\'t use the microwave yourself]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'お会計は780円になります。袋はご利用ですか？',
      romaji: 'Okaikei wa nanahyaku hachijuu en ni narimasu. Fukuro wa goriyou desu ka?',
      english: 'Your total is ¥780. Do you need a bag?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: '袋は要りません。Suicaで払います',
        romaji: 'Fukuro wa irimasen. Suica de haraimasu',
        english: 'No bag needed. I\'ll pay with Suica.',
      },
      distractors: [
        {
          japanese: '袋をください。現金で払います',
          romaji: 'Fukuro wo kudasai. Genkin de haraimasu',
          english: 'A bag please. I\'ll pay in cash. [Fine, but you specifically wanted no bag and to use Suica]',
        },
        {
          japanese: 'いくらですか？',
          romaji: 'Ikura desu ka?',
          english: 'How much is it? [They just told you — ¥780]',
        },
      ],
    },
  ],
}
