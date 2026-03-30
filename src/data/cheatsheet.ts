export interface CheatPhrase {
  english: string
  japanese: string
  romaji: string
  audioPhonetic: string
  note?: string
}

export interface CheatCategory {
  id: string
  label: string
  emoji: string
  phrases: CheatPhrase[]
}

export const cheatSheet: CheatCategory[] = [
  {
    id: 'airport',
    label: 'Airport',
    emoji: '✈️',
    phrases: [
      {
        english: 'Where is the baggage claim?',
        japanese: '手荷物受取所はどこですか？',
        romaji: 'Tenimotsu uketorijo wa doko desu ka?',
        audioPhonetic: 'teh-nee-moh-tsoo oo-keh-toh-ree-joh wah doh-koh deh-soo kah',
      },
      {
        english: 'I am here for sightseeing / tourism.',
        japanese: '観光です。',
        romaji: 'Kankou desu.',
        audioPhonetic: 'kahn-koh deh-soo',
        note: 'Say this at immigration.',
      },
      {
        english: 'Where is the exit / gate?',
        japanese: '出口はどこですか？',
        romaji: 'Deguchi wa doko desu ka?',
        audioPhonetic: 'deh-goo-chee wah doh-koh deh-soo kah',
      },
      {
        english: 'I would like to exchange money.',
        japanese: '両替をお願いします。',
        romaji: 'Ryougae wo onegaishimasu.',
        audioPhonetic: 'ryoh-gah-eh woh oh-neh-gai-shee-mah-soo',
      },
      {
        english: 'How do I get to the city center?',
        japanese: '市内へはどうやって行きますか？',
        romaji: 'Shinai e wa dou yatte ikimasu ka?',
        audioPhonetic: 'shee-nai eh wah doh yat-teh ee-kee-mah-soo kah',
      },
    ],
  },
  {
    id: 'train',
    label: 'Train',
    emoji: '🚆',
    phrases: [
      {
        english: 'One ticket to [destination], please.',
        japanese: '〇〇まで一枚ください。',
        romaji: '[destination] made ichimai kudasai.',
        audioPhonetic: 'mah-deh ee-chee-mai koo-dah-sai',
        note: 'Replace 〇〇 with your destination name.',
      },
      {
        english: 'Which platform for [train name]?',
        japanese: '〇〇番線はどこですか？',
        romaji: '[number]-bansen wa doko desu ka?',
        audioPhonetic: 'bahn-sehn wah doh-koh deh-soo kah',
      },
      {
        english: 'Does this train go to [station]?',
        japanese: 'この電車は〇〇に行きますか？',
        romaji: 'Kono densha wa [station] ni ikimasu ka?',
        audioPhonetic: 'koh-noh dehn-shah wah nee ee-kee-mah-soo kah',
      },
      {
        english: 'Please tell me when we arrive at [station].',
        japanese: '〇〇に着いたら教えてください。',
        romaji: '[station] ni tsuitara oshiete kudasai.',
        audioPhonetic: 'nee tsoo-ee-tah-rah oh-shee-eh-teh koo-dah-sai',
      },
      {
        english: 'I got on the wrong train.',
        japanese: '電車を乗り間違えました。',
        romaji: 'Densha wo norimachigemashita.',
        audioPhonetic: 'dehn-shah woh noh-ree-mah-chee-geh-mah-shtah',
      },
    ],
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    emoji: '🍜',
    phrases: [
      {
        english: 'A table for [number], please.',
        japanese: '〇人です。',
        romaji: '[number]-nin desu.',
        audioPhonetic: 'neen deh-soo',
        note: 'Hold up fingers for the number.',
      },
      {
        english: 'I will have this one, please.',
        japanese: 'これをください。',
        romaji: 'Kore wo kudasai.',
        audioPhonetic: 'koh-reh woh koo-dah-sai',
        note: 'Point at the menu item.',
      },
      {
        english: 'I have a [food] allergy.',
        japanese: '〇〇アレルギーがあります。',
        romaji: '[food]-arerugi ga arimasu.',
        audioPhonetic: 'ah-reh-roo-gee gah ah-ree-mah-soo',
      },
      {
        english: 'Check, please.',
        japanese: 'お会計をお願いします。',
        romaji: 'Okaikei wo onegaishimasu.',
        audioPhonetic: 'oh-kai-keh woh oh-neh-gai-shee-mah-soo',
      },
      {
        english: 'It was delicious!',
        japanese: 'おいしかったです！',
        romaji: 'Oishikatta desu!',
        audioPhonetic: 'oh-ee-shee-kat-tah deh-soo',
        note: 'Always appreciated by staff.',
      },
    ],
  },
  {
    id: 'hotel',
    label: 'Hotel',
    emoji: '🏨',
    phrases: [
      {
        english: 'I have a reservation. My name is ___.',
        japanese: '予約しています。〇〇です。',
        romaji: 'Yoyaku shite imasu. [name] desu.',
        audioPhonetic: 'yoh-yah-koo shteh ee-mah-soo',
      },
      {
        english: 'What time is check-out?',
        japanese: 'チェックアウトは何時ですか？',
        romaji: 'Chekku auto wa nanji desu ka?',
        audioPhonetic: 'chek-koo ah-oo-toh wah nahn-jee deh-soo kah',
      },
      {
        english: 'Can I have a late check-out?',
        japanese: 'レイトチェックアウトはできますか？',
        romaji: 'Reito chekku auto wa dekimasu ka?',
        audioPhonetic: 'reh-ee-toh chek-koo ah-oo-toh wah deh-kee-mah-soo kah',
      },
      {
        english: 'The air conditioning / hot water is not working.',
        japanese: 'エアコン／お湯が出ません。',
        romaji: 'Eakon / oyu ga demasen.',
        audioPhonetic: 'eh-ah-kohn / oh-yoo gah deh-mah-sehn',
      },
      {
        english: 'Please give me more towels.',
        japanese: 'タオルをもっとください。',
        romaji: 'Taoru wo motto kudasai.',
        audioPhonetic: 'tah-oh-roo woh moht-toh koo-dah-sai',
      },
    ],
  },
  {
    id: 'shopping',
    label: 'Shopping',
    emoji: '🛍️',
    phrases: [
      {
        english: 'How much is this?',
        japanese: 'これはいくらですか？',
        romaji: 'Kore wa ikura desu ka?',
        audioPhonetic: 'koh-reh wah ee-koo-rah deh-soo kah',
      },
      {
        english: 'Do you have a larger / smaller size?',
        japanese: 'もっと大きい／小さいサイズはありますか？',
        romaji: 'Motto ookii / chiisai saizu wa arimasu ka?',
        audioPhonetic: 'moht-toh oh-kee / chee-sai sai-zoo wah ah-ree-mah-soo kah',
      },
      {
        english: 'Can I pay by card?',
        japanese: 'カードで払えますか？',
        romaji: 'Kaado de haraemasu ka?',
        audioPhonetic: 'kah-doh deh hah-rah-eh-mah-soo kah',
      },
      {
        english: 'I am just looking, thank you.',
        japanese: '見ているだけです。',
        romaji: 'Mite iru dake desu.',
        audioPhonetic: 'mee-teh ee-roo dah-keh deh-soo',
        note: 'Say this when a staff member approaches.',
      },
      {
        english: 'Please wrap this as a gift.',
        japanese: 'プレゼント用に包んでください。',
        romaji: 'Purezento you ni tsutsunde kudasai.',
        audioPhonetic: 'poo-reh-zehn-toh yoh nee tsoo-tsoon-deh koo-dah-sai',
      },
    ],
  },
  {
    id: 'emergency',
    label: 'Emergency',
    emoji: '🚨',
    phrases: [
      {
        english: 'Help!',
        japanese: '助けてください！',
        romaji: 'Tasukete kudasai!',
        audioPhonetic: 'tah-soo-keh-teh koo-dah-sai',
      },
      {
        english: 'Please call an ambulance / the police.',
        japanese: '救急車／警察を呼んでください。',
        romaji: 'Kyuukyuusha / keisatsu wo yonde kudasai.',
        audioPhonetic: 'kyoo-kyoo-shah / keh-ee-sah-tsoo woh yohn-deh koo-dah-sai',
      },
      {
        english: 'I need a doctor.',
        japanese: '医者が必要です。',
        romaji: 'Isha ga hitsuyou desu.',
        audioPhonetic: 'ee-shah gah hee-tsoo-yoh deh-soo',
      },
      {
        english: 'I lost my passport / wallet.',
        japanese: 'パスポート／財布をなくしました。',
        romaji: 'Pasupooto / saifu wo nakushimashita.',
        audioPhonetic: 'pah-soo-poh-toh / sai-foo woh nah-koo-shee-mah-shtah',
      },
      {
        english: 'Where is the nearest hospital?',
        japanese: '一番近い病院はどこですか？',
        romaji: 'Ichiban chikai byouin wa doko desu ka?',
        audioPhonetic: 'ee-chee-bahn chee-kai byoh-een wah doh-koh deh-soo kah',
      },
    ],
  },
]
