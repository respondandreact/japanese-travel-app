import type { Dialogue } from '../../types'

export const hotelCheckin: Dialogue = {
  id: 'hotel-checkin',
  title: 'Hotel Check-in',
  scenario: 'You arrive at a business hotel in Osaka in the early afternoon. You have a reservation but it\'s before the official check-in time.',
  setting: 'Business hotel front desk, Osaka',
  emoji: '🏨',
  culturalNote: `Japanese hotel check-in is usually very smooth and formal. Staff will use very polite keigo (敬語, keigo — honorific language) which can sound unfamiliar even to Japanese learners. When presenting your passport, place it on the counter tray rather than handing it directly. Most business hotels have vending machines on every floor, coin laundry, and a communal bath or sauna. Room keys are often cards — return them to the front desk when you go out (this is normal practice in Japan, unlike most Western hotels). If you need anything at all, just call the front desk — service is exceptionally fast and attentive. Small bows throughout the interaction are natural and appreciated.`,
  lines: [
    {
      speaker: 'npc',
      japanese: 'いらっしゃいませ。ご予約はございますか？',
      romaji: 'Irasshaimase. Go-yoyaku wa gozaimasu ka?',
      english: 'Welcome. Do you have a reservation?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'はい、予約があります。スミスと申します',
        romaji: 'Hai, yoyaku ga arimasu. Sumisu to moushimasu',
        english: 'Yes, I have a reservation. My name is Smith.',
      },
      distractors: [
        {
          japanese: 'チェックインをお願いします',
          romaji: 'Chekkuin wo onegaishimasu',
          english: 'Check-in, please. [Fine as a standalone but doesn\'t answer the reservation question]',
        },
        {
          japanese: '部屋はありますか？',
          romaji: 'Heya wa arimasu ka?',
          english: 'Do you have rooms? [You made a reservation — this implies you didn\'t]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'スミス様、ご確認ありがとうございます。パスポートをお見せいただけますか？',
      romaji: 'Sumisu sama, go-kakunin arigatou gozaimasu. Pasupooto wo omise itadakemasu ka?',
      english: 'Thank you, Mr./Ms. Smith. Could I see your passport, please?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'はい、どうぞ',
        romaji: 'Hai, douzo',
        english: 'Yes, here you are. (placing it on the tray)',
      },
      distractors: [
        {
          japanese: 'パスポートをなくしました',
          romaji: 'Pasupooto wo nakushimashita',
          english: 'I lost my passport. [Only say this if actually true — very serious]',
        },
        {
          japanese: 'なぜですか？',
          romaji: 'Naze desu ka?',
          english: 'Why? [This is rude — passport checks are standard at all Japanese hotels by law]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'ありがとうございます。チェックインは15時からとなっておりますが、お部屋の準備ができております。ご案内できます。',
      romaji: 'Arigatou gozaimasu. Chekkuin wa juugo ji kara to natte orimasu ga, oheya no junbi ga dekite orimasu. Go-annai dekimasu.',
      english: 'Thank you. Check-in is normally from 3pm, but your room is ready and we can take you up now.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'ありがとうございます。助かります',
        romaji: 'Arigatou gozaimasu. Tasukarimasu',
        english: 'Thank you so much. That\'s a great help.',
      },
      distractors: [
        {
          japanese: 'それは当然です',
          romaji: 'Sore wa touzen desu',
          english: 'That\'s only natural. [Rude — the early check-in is a courtesy, not a right]',
        },
        {
          japanese: 'もっと早くできませんか？',
          romaji: 'Motto hayaku dekimasen ka?',
          english: 'Can\'t you do it even earlier? [The room is already ready — this makes no sense]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'こちらがルームキーでございます。812号室です。エレベーターは右手にございます。ご不明な点があればフロントまでお申し付けください。',
      romaji: 'Kochira ga ruumu kii de gozaimasu. Happyaku juuni goushitsu desu. Erebeetaa wa migite ni gozaimasu. Go-fuumei na ten ga areba furonto made omoushitsuke kudasai.',
      english: 'Here is your room key. You\'re in room 812. The elevator is on your right. Please let the front desk know if you need anything.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'ありがとうございます。朝食は何時からですか？',
        romaji: 'Arigatou gozaimasu. Choushoku wa nanji kara desu ka?',
        english: 'Thank you. What time does breakfast start?',
      },
      distractors: [
        {
          japanese: 'Wi-Fiはありますか？',
          romaji: 'Wai-fai wa arimasu ka?',
          english: 'Do you have Wi-Fi? [Reasonable question, but ignores the warm send-off and is a bit abrupt]',
        },
        {
          japanese: 'もっと安い部屋はありますか？',
          romaji: 'Motto yasui heya wa arimasu ka?',
          english: 'Are there cheaper rooms? [You\'ve already checked in — very strange timing]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: '朝食は7時から10時まで、1階のレストランでございます。',
      romaji: 'Choushoku wa shichi ji kara juu ji made, ikkai no resutoran de gozaimasu.',
      english: 'Breakfast is from 7am to 10am in the restaurant on the first floor.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'わかりました。よろしくお願いします',
        romaji: 'Wakarimashita. Yoroshiku onegaishimasu',
        english: 'Got it. Thank you, I\'m in your care.',
      },
      distractors: [
        {
          japanese: 'それだけですか？',
          romaji: 'Sore dake desu ka?',
          english: 'Is that all? [Dismissive — this is rude at the end of a polite interaction]',
        },
        {
          japanese: '朝食は含まれていますか？',
          romaji: 'Choushoku wa fukumarete imasu ka?',
          english: 'Is breakfast included? [You should know this from your booking — ask only if genuinely unsure]',
        },
      ],
    },
  ],
}
