import type { Dialogue } from '../../types'

export const ramenRestaurant: Dialogue = {
  id: 'ramen-restaurant',
  title: 'Ordering Ramen',
  scenario: 'You walk into a busy ramen shop in Shinjuku and want to order tonkotsu ramen with extra noodles.',
  setting: 'A counter-seat ramen shop, Shinjuku, Tokyo',
  emoji: '🍜',
  culturalNote: `Ramen shops in Japan are often counter-only, and you'll usually buy a ticket from a vending machine (券売機, kensakuki) near the entrance before sitting down. Hand the ticket to the chef without saying much — just a nod is fine. Slurping your noodles loudly is not rude; it's actually a sign you're enjoying them. When the chef or staff says "いらっしゃいませ", you don't need to respond — just find a seat. Tipping is never done in Japan. When you leave, saying "ごちそうさまでした" (gochisousama deshita — thank you for the meal) to the staff is a small but appreciated gesture.`,
  lines: [
    {
      speaker: 'npc',
      japanese: 'いらっしゃいませ！何名様ですか？',
      romaji: 'Irasshaimase! Nan mei sama desu ka?',
      english: 'Welcome! How many people?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: '一人です',
        romaji: 'Hitori desu',
        english: 'Just one person.',
      },
      distractors: [
        {
          japanese: '一つください',
          romaji: 'Hitotsu kudasai',
          english: 'One (item), please. [Wrong context — this is for ordering objects, not people]',
        },
        {
          japanese: '席はありますか？',
          romaji: 'Seki wa arimasu ka?',
          english: 'Do you have seats? [Awkward — the host is already seating you]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'こちらへどうぞ。ご注文はお決まりですか？',
      romaji: 'Kochira e douzo. Gochuumon wa okimari desu ka?',
      english: 'This way, please. Have you decided on your order?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'とんこつラーメンをお願いします。麺を多めにできますか？',
        romaji: 'Tonkotsu raamen wo onegaishimasu. Men wo oome ni dekimasu ka?',
        english: 'Tonkotsu ramen, please. Can I get extra noodles?',
      },
      distractors: [
        {
          japanese: 'とんこつラーメンはありますか？',
          romaji: 'Tonkotsu raamen wa arimasu ka?',
          english: 'Do you have tonkotsu ramen? [You can see it on the menu — this sounds hesitant]',
        },
        {
          japanese: 'ラーメンを二つください',
          romaji: 'Raamen wo futatsu kudasai',
          english: 'Two ramens, please. [You said you\'re alone]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'かしこまりました。麺の硬さはいかがですか？普通、硬め、柔らかめがあります。',
      romaji: 'Kashikomarimashita. Men no katasa wa ikaga desu ka? Futsuu, katame, yawarakame ga arimasu.',
      english: 'Certainly. How would you like your noodle firmness? We have regular, firm, or soft.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: '硬めでお願いします',
        romaji: 'Katame de onegaishimasu',
        english: 'Firm, please.',
      },
      distractors: [
        {
          japanese: '辛くしてください',
          romaji: 'Karaku shite kudasai',
          english: 'Make it spicy, please. [Not what was asked — this is about spice, not firmness]',
        },
        {
          japanese: '全部ください',
          romaji: 'Zenbu kudasai',
          english: 'All of them, please. [Doesn\'t make sense for a noodle preference]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: '少々お待ちください。',
      romaji: 'Shoushou omachi kudasai.',
      english: 'Please wait a moment.',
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
          japanese: 'いただきます',
          romaji: 'Itadakimasu',
          english: 'Let\'s eat! [You say this when the food arrives, not while waiting]',
        },
        {
          japanese: 'お会計をお願いします',
          romaji: 'Okaikei wo onegaishimasu',
          english: 'The bill, please. [Way too early — the food hasn\'t arrived yet]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'お待たせしました。とんこつラーメンでございます。どうぞ。',
      romaji: 'Omatase shimashita. Tonkotsu raamen de gozaimasu. Douzo.',
      english: 'Sorry for the wait. Here is your tonkotsu ramen. Please enjoy.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'いただきます！',
        romaji: 'Itadakimasu!',
        english: 'Thank you, I\'ll receive this! (said before eating)',
      },
      distractors: [
        {
          japanese: 'ごちそうさまでした',
          romaji: 'Gochisousama deshita',
          english: 'Thank you for the meal! [This is said after finishing — the food just arrived]',
        },
        {
          japanese: 'すみません、これは何ですか？',
          romaji: 'Sumimasen, kore wa nan desu ka?',
          english: 'Excuse me, what is this? [You ordered it — you know what it is]',
        },
      ],
    },
  ],
}
