import type { Dialogue } from '../../types'

export const trainTicket: Dialogue = {
  id: 'train-ticket',
  title: 'Buying a Train Ticket',
  scenario: 'You\'re at a JR station and want to buy a ticket to Kyoto on the Shinkansen. You ask a station staff member for help.',
  setting: 'JR Tokyo Station ticket office',
  emoji: '🚄',
  culturalNote: `JR (Japan Railways) and private rail lines are separate — a Shinkansen to Kyoto uses JR. If you have a JR Pass, you can board many Shinkansen for free (except Nozomi and Mizuho) — just show it at the gate. Tickets are sold at green windows (みどりの窓口, Midori no Madoguchi) for in-person help, or at machines for self-service. The reserved seat cars (指定席, shiteiseki) guarantee you a seat; unreserved (自由席, jiyuuseki) are first-come. Bowing a small nod when receiving your ticket and change is normal and appreciated. Never hand money or cards directly into someone's hand — place them on the tray provided.`,
  lines: [
    {
      speaker: 'npc',
      japanese: 'いらっしゃいませ。どこへ行かれますか？',
      romaji: 'Irasshaimase. Doko e ikaremasu ka?',
      english: 'Welcome. Where are you headed?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: '京都まで一枚お願いします',
        romaji: 'Kyouto made ichimai onegaishimasu',
        english: 'One ticket to Kyoto, please.',
      },
      distractors: [
        {
          japanese: '京都はどこですか？',
          romaji: 'Kyouto wa doko desu ka?',
          english: 'Where is Kyoto? [You\'re at a ticket window — ask for a ticket, not directions]',
        },
        {
          japanese: '新幹線に乗りたいです',
          romaji: 'Shinkansen ni noritai desu',
          english: 'I want to ride the Shinkansen. [True, but doesn\'t specify destination or quantity]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: '指定席と自由席、どちらになさいますか？',
      romaji: 'Shiteiseki to jiyuuseki, dochira ni nasaimasu ka?',
      english: 'Would you like a reserved seat or an unreserved seat?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: '指定席をお願いします',
        romaji: 'Shiteiseki wo onegaishimasu',
        english: 'A reserved seat, please.',
      },
      distractors: [
        {
          japanese: '窓側をお願いします',
          romaji: 'Madogawa wo onegaishimasu',
          english: 'A window seat, please. [This is a follow-up preference, not an answer to reserved/unreserved]',
        },
        {
          japanese: '何時に出発しますか？',
          romaji: 'Nanji ni shuppatsu shimasu ka?',
          english: 'What time does it depart? [Unanswered the direct question asked]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: '何時頃のご出発をご希望ですか？',
      romaji: 'Nanji goro no go-shuppatsu wo go-kibou desu ka?',
      english: 'Around what time would you like to depart?',
    },
    {
      speaker: 'user',
      correct: {
        japanese: '午後二時頃でお願いします',
        romaji: 'Gogo niji goro de onegaishimasu',
        english: 'Around 2pm, please.',
      },
      distractors: [
        {
          japanese: '早い方がいいです',
          romaji: 'Hayai hou ga ii desu',
          english: 'The earlier one is better. [Vague — doesn\'t give a time]',
        },
        {
          japanese: '今すぐ出発したいです',
          romaji: 'Ima sugu shuppatsu shitai desu',
          english: 'I want to leave right now. [This is a ticket purchase, not an urgent dash]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: '14時03分発の「のぞみ」はいかがですか？自由席はご利用いただけませんが。',
      romaji: 'Juuyon ji san pun hatsu no "Nozomi" wa ikaga desu ka? Jiyuuseki wa goriyou itadakemasen ga.',
      english: 'How about the 14:03 Nozomi? Note that unreserved seats are not available on this train.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'それでお願いします。窓側の席はありますか？',
        romaji: 'Sore de onegaishimasu. Madogawa no seki wa arimasu ka?',
        english: 'That works, please. Are there any window seats available?',
      },
      distractors: [
        {
          japanese: '自由席で大丈夫です',
          romaji: 'Jiyuuseki de daijoubu desu',
          english: 'Unreserved is fine. [The agent just said it\'s not available on the Nozomi]',
        },
        {
          japanese: 'もっと安い電車はありますか？',
          romaji: 'Motto yasui densha wa arimasu ka?',
          english: 'Is there a cheaper train? [Possible, but ignores the question answered and seems rude mid-transaction]',
        },
      ],
    },
    {
      speaker: 'npc',
      japanese: 'はい、ございます。お代金は18,800円になります。',
      romaji: 'Hai, gozaimasu. Odaikin wa juhassen happyaku en ni narimasu.',
      english: 'Yes, we do. The total is ¥18,800.',
    },
    {
      speaker: 'user',
      correct: {
        japanese: 'カードで払えますか？',
        romaji: 'Kaado de haraemasu ka?',
        english: 'Can I pay by card?',
      },
      distractors: [
        {
          japanese: 'それは高すぎます',
          romaji: 'Sore wa takasugimasu',
          english: 'That\'s too expensive. [The price is fixed — this comes across as rude]',
        },
        {
          japanese: '領収書をください',
          romaji: 'Ryoushuusho wo kudasai',
          english: 'A receipt, please. [You haven\'t paid yet — ask for payment method first]',
        },
      ],
    },
  ],
}
