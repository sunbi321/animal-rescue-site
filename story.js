(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // MULTILINGUAL STORY DICTIONARY (EN DEFAULT + KO / JA OPTIONAL)
  // =========================================================================
  const I18N = {
    en: {
      subtitle: 'Help! Animal Rescue',
      nav1: 'Rescue Puzzle', nav2: 'Gimmicks', nav3: 'Village', nav4: 'Rare Dex', nav5: '1v1 Battle', navSupport: 'Support', navCta: 'Free Download',
      rail0: 'Prologue', rail1: '01 Rescue', rail2: '02 Gimmicks', rail3: '03 Village', rail4: '04 Dex', rail5: '05 Battle', rail6: 'Download',
      proKicker: '📖 A 16-bit woodland rescue puzzle story',
      proTitle: 'Three long friends,<br><em>one cozy rescue!</em>',
      proLead: 'On a sunlit morning, adorable animals wandered off in the paper forest. Match 3 identical friends into one pen, send them home on the rescue truck, and watch your 80-stage village bloom.',
      appStore: 'Download on App Store', googlePlay: 'Get it on Google Play', trailer: 'Watch Trailer',
      polLeft: 'Friends waiting in the woods', polRight: 'Rescue truck to the rescue!',
      meadowLabel: '🐾 Tap or hover the animals — watch them squish!',
      scrollCue: '↓ Scroll down to begin the story',
      ch1Kicker: 'CHAPTER 01 · MATCH-3 SORT PUZZLE',
      ch1Title: 'Slide into open pens,<br><em>rescue three at once!</em>',
      ch1Lead: 'Bring 3 matching long animals together and watch them squish with joy before hopping onto the rescue truck. Easy one-hand controls with endlessly satisfying puzzle flow.',
      demoTitle: '🎮 Try rescuing 3 Lions right here', demoReplay: 'Replay ↻',
      demoDone: '🎉 Rescued! +1', demoDoneSub: 'The rescue truck is heading to your village!',
      trayBtn: 'Add Lion',
      ch2Kicker: 'CHAPTER 02 · 10+ SPECIAL GIMMICKS',
      ch2Title: 'Deeper in the woods,<br><em>clever surprises await!</em>',
      ch2Lead: 'Every stage introduces fresh tactical twists — crack frosty ice, pop mystery bushes, slide heart-linked duos, and unlock gates, each taught with bite-sized tutorials.',
      g1t: 'Frozen Ice', g1d: 'Rescue nearby animals to crack and shatter thick ice.',
      g2t: 'Mystery Bushes', g2d: 'Pop leafy ? bushes open to reveal hidden friends.',
      g3t: 'Heart Duos', g3d: 'Heart-linked buddies slide together as one pair.',
      g4t: 'Timed & Coin Locks', g4d: 'Hit rescue goals or pay coins to unlock new pens.',
      gStatus: [
        '❄️ Cracking Frozen Ice (2 → 1 → Shatter!)',
        '🌿 Popping Mystery Bushes (? → Revealed!)',
        '💖 Heart Duo Sliding Together → Rescued!',
        '🔓 Unlocking Coin Gate → Pen Opened!'
      ],
      ch3Kicker: 'CHAPTER 03 · 80-STAGE GROWING VILLAGE',
      ch3Title: 'From a tiny sprout to<br><em>a living forest village!</em>',
      ch3Lead: 'Start with a single baby acorn sprout. As you clear stages, cozy homes organically grow, bridges open with dazzling fireworks at Lv.51 & Lv.75, and your village comes alive.',
      vTabs: [
        { lv: 'Lv. 1', name: 'Baby Sprout', cap: '🌱 Your cozy journey begins with a single baby acorn sprout.' },
        { lv: 'Lv. 16', name: 'Growing Homes', cap: '🌰 Acorn houses steadily grow taller as you rescue more friends.' },
        { lv: 'Lv. 51', name: 'Bridge & Fireworks', cap: '🎆 Bridges unlock with celebratory fireworks across the river!' },
        { lv: 'Lv. 80', name: 'Full Village', cap: '🏡 Spinning waterwheel, farms, campfire & cherry blossoms in full bloom!' }
      ],
      fwBadge: '🎆 Bridge Unlocked!',
      ch4Kicker: 'CHAPTER 04 · PARCHMENT RARE ANIMAL DEX',
      ch4Title: 'Unroll your scroll,<br><em>collect 5 glowing tiers!</em>',
      ch4Lead: 'Drag the parchment left or right just like in the game! Watch both wooden rollers turn as you browse 39 residents and collect shimmering Rare to Legend variants.',
      dragHint: '👆 Drag the parchment left or right — or tap a rarity card below!',
      dexHeader: 'Animal Dex',
      tiers: ['Rare', 'Unique', 'Epic', 'Mythic', 'Legend'],
      dexEntries: [
        { no: 'No.02', short: 'Logan', name: 'Logan the Long Cat', tier: 0, color: '#2fa866', lit: [0, 1, 2, 4], bio: 'Always lying down, yet constantly drifting into deep philosophical daydreams. Asks weird questions, but always lands on his feet.' },
        { no: 'No.09', short: 'Dumbo', name: 'Dumbo the Elephant', tier: 1, color: '#3494f5', lit: [0, 1], bio: 'A gentle giant who lifts his friends straight onto the rescue truck. Shimmers with a cool sapphire Unique aura.' },
        { no: 'No.15', short: 'Stella', name: 'Stella the Star Fox', tier: 2, color: '#964ceb', lit: [0, 1, 2], bio: 'Wrapped in a starry twilight coat, Stella knows every secret trail and mystery bush in the forest.' },
        { no: 'No.21', short: 'Mochi', name: 'Mochi the Red Panda', tier: 3, color: '#eb4656', lit: [0, 2, 3], bio: 'Throws both paws up whenever surprised! Spotting this radiant crimson Mythic friend is a rare woodland celebration.' },
        { no: 'No.05', short: 'Leon', name: 'Legend Leon', tier: 4, color: '#e6a510', lit: [0, 1, 2, 3, 4], bio: 'Crowned with a golden sunlit mane. Discovering this ultra-rare Legend variant lights up your parchment scroll in pure gold.' }
      ],
      ch5Kicker: 'CHAPTER 05 · LIVE 1V1 SPEED BATTLE',
      ch5Title: 'Same puzzle board,<br><em>thrilling real-time duel!</em>',
      ch5Lead: 'Pure skill, zero luck gap. Face a live rival on the exact same board layout and race to see who rescues every animal first!',
      raceYou: 'You · ForestCrew', raceRival: 'Rival · PaperBoat',
      epiKicker: '✨ EPILOGUE · YOUR FOREST FRIENDS ARE WAITING',
      epiTitle: 'Ready to start your<br><em>animal rescue journey?</em>',
      epiLead: 'Download free on iOS & Android today and grow your own woodland village and glowing rare dex.',
      qrTitle: 'Scan QR to Download', qrDesc: 'Automatically routes to the App Store or Google Play on your phone.',
      footSupport: 'Player support', footPrivacy: 'Privacy policy', footDelete: 'Account deletion',
      pets: ['Lion', 'Llama', 'Croc', 'Long Cat', 'Fox', 'Red Panda']
    },
    ko: {
      subtitle: '동물구조대',
      nav1: '구조 퍼즐', nav2: '특수 기믹', nav3: '성장 마을', nav4: '희귀 도감', nav5: '실시간 배틀', navSupport: '고객지원', navCta: '무료 다운로드',
      rail0: '프롤로그', rail1: '01 구조', rail2: '02 기믹', rail3: '03 마을', rail4: '04 도감', rail5: '05 배틀', rail6: '다운로드',
      proKicker: '📖 16비트 숲속 동물 구조 퍼즐 이야기',
      proTitle: '길쭉한 숲속 친구들,<br><em>세 마리 모아 구조해요!</em>',
      proLead: '어느 햇살 좋은 아침, 숲속 동물 친구들이 길을 잃었어요. 같은 동물 3마리를 한 칸에 모아 구조 트럭으로 보내고, 새싹에서 80스테이지까지 자라나는 나만의 숲속 마을을 완성해 보세요.',
      appStore: 'App Store 다운로드', googlePlay: 'Google Play 다운로드', trailer: '트레일러 보기',
      polLeft: '숲속에서 기다리는 친구들', polRight: '구조 트럭 출동!',
      meadowLabel: '🐾 친구들을 눌러보세요! 찌그러지며 인사해요',
      scrollCue: '↓ 아래로 스크롤해 이야기를 시작하세요',
      ch1Kicker: 'CHAPTER 01 · 3매치 구조 퍼즐',
      ch1Title: '빈 칸으로 쏙쏙 옮겨<br><em>세 마리를 모아주세요</em>',
      ch1Lead: '같은 동물 3마리가 한 칸에 모이면 기분 좋게 찌그러지며 구조 완료! 직관적인 한 손 조작으로 누구나 10초 만에 푹 빠지는 손맛을 느낄 수 있어요.',
      demoTitle: '🎮 직접 눌러서 3마리 구조해 보기', demoReplay: '다시 해보기 ↻',
      demoDone: '🎉 구조 완료! +1', demoDoneSub: '구조 트럭이 숲속 마을로 출발했어요!',
      trayBtn: '사자 넣기',
      ch2Kicker: 'CHAPTER 02 · 10종+ 특수 기믹',
      ch2Title: '숲속 깊은 곳엔<br><em>다채로운 기믹이 가득!</em>',
      ch2Lead: '단순한 3매치를 넘어 매 스테이지마다 얼음, 물음표 수풀, 하트 단짝, 코인 자물쇠 등 새로운 기믹이 등장합니다.',
      g1t: '얼음 칸', g1d: '주변 동물을 구조해 차가운 얼음을 깨뜨리세요.',
      g2t: '물음표 수풀', g2d: '풀숲을 톡 터뜨려 숨어있는 동물을 확인해 보세요.',
      g3t: '하트 단짝', g3d: '꼭 붙어 다니는 단짝 친구들은 함께 이동해요.',
      g4t: '시간·코인 자물쇠', g4d: '목표를 달성하거나 코인으로 잠긴 칸을 열어보세요.',
      gStatus: [
        '❄️ 얼음 깨기 (2 → 1 → 와장창!)',
        '🌿 물음표 수풀 터뜨리기 (? → 친구 등장!)',
        '💖 하트 단짝 함께 이동 → 구조 완료!',
        '🔓 코인 자물쇠 해제 → 새 칸 오픈!'
      ],
      ch3Kicker: 'CHAPTER 03 · 80스테이지 성장 마을',
      ch3Title: '작은 도토리 새싹이<br><em>살아있는 숲속 마을로!</em>',
      ch3Lead: '처음엔 아기 새싹 하나뿐이던 숲이 스테이지를 깰수록 도토리 집으로 쑥쑥 자라납니다. 51·75스테이지에서는 화려한 불꽃놀이와 함께 새 다리가 열려요!',
      vTabs: [
        { lv: 'Lv. 1', name: '아기 새싹', cap: '🌱 아기 도토리 새싹 하나에서 평화로운 이야기가 시작돼요.' },
        { lv: 'Lv. 16', name: '자라는 집', cap: '🌰 스테이지를 깰수록 도토리 집이 쑥쑥 자라나 문이 생겨요.' },
        { lv: 'Lv. 51', name: '다리 개통 🎆', cap: '🎆 화려한 불꽃놀이와 함께 강 건너 동쪽 다리가 열려요!' },
        { lv: 'Lv. 80', name: '완성된 마을', cap: '🏡 물레방아, 모닥불, 텃밭, 벚꽃나무까지 꽉 찬 숲속 동물 마을!' }
      ],
      fwBadge: '🎆 다리 개통 불꽃놀이!',
      ch4Kicker: 'CHAPTER 04 · 양피지 두루마리 희귀 도감',
      ch4Title: '두루마리를 옆으로 넘기면<br><em>5등급 희귀 친구들이 반짝!</em>',
      ch4Lead: '게임처럼 양피지 두루마리를 손이나 마우스로 좌우로 끌어보세요! 양쪽 두루마리가 감기고 풀리며 5등급 희귀 친구들의 이야기를 볼 수 있어요.',
      dragHint: '👆 양피지를 좌우로 드래그하거나 아래 희귀 카드를 눌러보세요!',
      dexHeader: '동물 도감',
      tiers: ['레어', '유니크', '에픽', '신화', '전설'],
      dexEntries: [
        { no: 'No.02', short: '로건', name: '길쭉냥 로건', tier: 0, color: '#2fa866', lit: [0, 1, 2, 4], bio: '늘 누워 있지만 이상한 상상을 많이 하는 철학자 고양이예요. 가끔 엉뚱한 질문을 던져 모두를 당황시키지만 구조 실력은 최고랍니다.' },
        { no: 'No.09', short: '덤보', name: '코끼리 덤보', tier: 1, color: '#3494f5', lit: [0, 1], bio: '커다란 귀를 펄럭이며 친구들을 번쩍 들어 구조 트럭에 태워주는 든든한 힘장사! 푸른빛 유니크 오라가 은은하게 감돌아요.' },
        { no: 'No.15', short: '스텔라', name: '여우 스텔라', tier: 2, color: '#964ceb', lit: [0, 1, 2], bio: '별빛 무늬 망토를 두른 숲속 길잡이 여우예요. 물음표 수풀 속에 숨어 있는 친구들의 위치를 기가 막히게 찾아낸답니다.' },
        { no: 'No.21', short: '모찌', name: '레서판다 모찌', tier: 3, color: '#eb4656', lit: [0, 2, 3], bio: '놀라면 두 팔을 번쩍 드는 숲속 인기스타! 붉은빛 신화 등급으로 만나면 마을 전체가 들썩일 정도로 희귀한 친구예요.' },
        { no: 'No.05', short: '레온', name: '전설 사자 레온', tier: 4, color: '#e6a510', lit: [0, 1, 2, 3, 4], bio: '황금빛 갈기가 찬란하게 빛나는 숲속의 수호자! 극히 낮은 확률로 등장하는 전설 등급을 도감에 등록하면 엄청난 행운이 찾아와요.' }
      ],
      ch5Kicker: 'CHAPTER 05 · 실시간 1:1 스피드 배틀',
      ch5Title: '똑같은 퍼즐 배치로<br><em>짜릿한 실시간 1:1 승부!</em>',
      ch5Lead: '운이 아닌 순수 실력 대결! 상대방과 완전히 동일한 보드 배치에서 누가 더 빠르게 동물들을 구조 트럭에 태우는지 실시간으로 겨뤄보세요.',
      raceYou: '나 · 숲속구조대', raceRival: '상대 · 종이배',
      epiKicker: '✨ EPILOGUE · 지금 숲속으로 떠나세요',
      epiTitle: '동물 친구들이<br><em>당신을 기다리고 있어요</em>',
      epiLead: 'iOS와 Android에서 무료로 다운로드하고, 나만의 숲속 동물 마을과 전설 도감을 완성해 보세요.',
      qrTitle: '스마트폰으로 QR 스캔', qrDesc: '카메라로 스캔하면 iOS / Android 스토어로 자동 연결돼요.',
      footSupport: '고객지원', footPrivacy: '개인정보처리방침', footDelete: '계정 삭제',
      pets: ['사자', '라마', '악어', '길쭉냥', '여우', '레서판다']
    },
    ja: {
      subtitle: 'どうぶつレスキュー',
      nav1: 'パズル', nav2: '特殊ギミック', nav3: '育つ森の村', nav4: 'レア図鑑', nav5: '1対1バトル', navSupport: 'サポート', navCta: '無料ダウンロード',
      rail0: 'プロローグ', rail1: '01 レスキュー', rail2: '02 ギミック', rail3: '03 森の村', rail4: '04 図鑑', rail5: '05 バトル', rail6: 'ダウンロード',
      proKicker: '📖 16ビット森のどうぶつレスキュー物語',
      proTitle: 'のっぽな動物たちを<br><em>3つ揃えてレスキュー！</em>',
      proLead: 'ある晴れた朝、森のかわいい動物たちが迷子に。同じ動物を3匹そろえてレスキュートラックへ！芽から80ステージまで育つ森の村とレア図鑑を完成させよう。',
      appStore: 'App Storeで入手', googlePlay: 'Google Playで入手', trailer: 'トレーラーを見る',
      polLeft: '森で待つなかまたち', polRight: 'レスキュートラック出動！',
      meadowLabel: '🐾 動物をタップしてみて！むぎゅっと挨拶するよ',
      scrollCue: '↓ 下にスクロールして物語をはじめよう',
      ch1Kicker: 'CHAPTER 01 · 3マッチ仕分けパズル',
      ch1Title: '空きスペースに動かして<br><em>3匹そろえて救助！</em>',
      ch1Lead: '同じ動物が3匹そろうと、むぎゅっと可愛く弾けてレスキュー完了！片手でサクッと遊べる気持ちいいパズル体験を楽しめます。',
      demoTitle: '🎮 タップしてライオン3匹を救助してみよう', demoReplay: 'もう一度 ↻',
      demoDone: '🎉 レスキュー完了！ +1', demoDoneSub: 'トラックが森の村へ出発しました！',
      trayBtn: 'ライオンを入れる',
      ch2Kicker: 'CHAPTER 02 · 10種以上の特殊ギミック',
      ch2Title: '森の奥には<br><em>多彩なギミックがいっぱい！</em>',
      ch2Lead: '氷ブロック、ハテナ茂み、ハートペア、タイムロックまで！新しいギミックは丁寧なチュートリアル付きで楽しく攻略できます。',
      g1t: '氷ブロック', g1d: 'まわりの動物を救助して冷たい氷を割ろう。',
      g2t: 'ハテナ茂み', g2d: '茂みの中に隠れた動物を見つけ出そう。',
      g3t: 'ハートペア', g3d: '仲良しペアはいつも一緒に移動するよ。',
      g4t: 'カギ・コインロック', g4d: '条件をクリアして閉じたスペースを開放しよう。',
      gStatus: [
        '❄️ 氷ブロックを割ろう (2 → 1 → パリン！)',
        '🌿 ハテナ茂みをオープン (? → 発見！)',
        '💖 ハートペアが一緒に移動 → レスキュー！',
        '🔓 コインロック解除 → 新スペース開放！'
      ],
      ch3Kicker: 'CHAPTER 03 · 80ステージ成長する森の村',
      ch3Title: '小さなドングリの芽が<br><em>にぎやかな森の村へ！</em>',
      ch3Lead: '最初は芽がひとつだけの森が、ステージを進めるほどドングリの家に成長！Lv.51・75では豪華な花火とともに新しい橋が開通します。',
      vTabs: [
        { lv: 'Lv. 1', name: 'ちいさな芽', cap: '🌱 たったひとつのドングリの芽から物語がはじまります。' },
        { lv: 'Lv. 16', name: '育つおうち', cap: '🌰 ステージクリアごとにドングリの家がすくすく成長！' },
        { lv: 'Lv. 51', name: '橋が開通 🎆', cap: '🎆 豪華な打ち上げ花火と一緒に新しい橋がオープン！' },
        { lv: 'Lv. 80', name: '完成した村', cap: '🏡 水車小屋、焚き火、畑、桜まで揃う夢の森の村！' }
      ],
      fwBadge: '🎆 橋の開通花火！',
      ch4Kicker: 'CHAPTER 04 · 巻物のレア動物図鑑',
      ch4Title: '巻物を横にめくれば<br><em>5段階のレア仲間が輝く！</em>',
      ch4Lead: 'ゲームと同じように巻物を左右にドラッグしてみよう！両端の巻き軸がくるくる回り、レア〜伝説ランクの仲間たちに出会えます。',
      dragHint: '👆 巻物を左右にドラッグするか、下のレアカードをタップ！',
      dexHeader: '動物図鑑',
      tiers: ['レア', 'ユニーク', 'エピック', '神話', '伝説'],
      dexEntries: [
        { no: 'No.02', short: 'ローガン', name: 'ながねこ ローガン', tier: 0, color: '#2fa866', lit: [0, 1, 2, 4], bio: 'いつも寝そべって不思議な想像をしている哲学者タイプ。ときどき突拍子もない質問でみんなを驚かせます。' },
        { no: 'No.09', short: 'ジャンボ', name: 'ゾウ ジャンボ', tier: 1, color: '#3494f5', lit: [0, 1], bio: '大きな耳をパタパタさせながら仲間をトラックへ運ぶ頼もしい力持ち。青いユニークオーラが輝きます。' },
        { no: 'No.15', short: 'ステラ', name: 'キツネ ステラ', tier: 2, color: '#964ceb', lit: [0, 1, 2], bio: '星空模様の毛並みが自慢の案内人。茂みに隠れた仲間を見つけるのが大得意です。' },
        { no: 'No.21', short: 'モチ', name: 'レッサーパンダ モチ', tier: 3, color: '#eb4656', lit: [0, 2, 3], bio: '驚くと両手をバンザイする森の人気者！赤い神話ランクに出会えたら超ラッキー。' },
        { no: 'No.05', short: 'レオン', name: '伝説ライオン レオン', tier: 4, color: '#e6a510', lit: [0, 1, 2, 3, 4], bio: '黄金のたてがみがまぶしい森の守護者。めったに出会えない伝説ランクを図鑑に刻もう！' }
      ],
      ch5Kicker: 'CHAPTER 05 · リアルタイム1対1バトル',
      ch5Title: '同じ盤面で競う<br><em>白熱のスピード対決！</em>',
      ch5Lead: 'ライバルとまったく同じ盤面でスタート！どちらが速く動物たちをレスキューできるか、リアルタイムで勝負しよう。',
      raceYou: 'あなた · 森の救助隊', raceRival: 'ライバル · 紙ふね',
      epiKicker: '✨ EPILOGUE · さあ、森の冒険へ出かけよう',
      epiTitle: 'のっぽな仲間たちが<br><em>あなたを待っています</em>',
      epiLead: 'iOS・Androidで無料ダウンロード。あなただけの森の村とレア動物図鑑を完成させよう！',
      qrTitle: 'スマホでQRをスキャン', qrDesc: 'カメラで読み取るとApp Store / Google Playへ自動移動します。',
      footSupport: 'サポート', footPrivacy: 'プライバシーポリシー', footDelete: 'アカウント削除',
      pets: ['ライオン', 'ラマ', 'ワニ', 'ながねこ', 'キツネ', 'レッサーパンダ']
    }
  };

  // Default ALWAYS English unless ?lang=ko|ja is passed
  let curLang = 'en';
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang && I18N[urlLang]) curLang = urlLang;

  const dexSprites = [
    './assets/zoopuzzle/long-cat.png',
    './assets/zoopuzzle/elephant.png',
    './assets/zoopuzzle/fox.png',
    './assets/zoopuzzle/red-panda.png',
    './assets/zoopuzzle/lion.png',
  ];
  const tierColors = ['#2fa866', '#3494f5', '#964ceb', '#eb4656', '#e6a510'];
  const tierGlows  = ['rgba(47,168,102,0.3)', 'rgba(52,148,245,0.3)', 'rgba(150,76,235,0.3)', 'rgba(235,70,86,0.34)', 'rgba(242,184,36,0.44)'];

  let activeVillageStage = 0;
  let activeDexIndex = 0; // Page 0: Right roll thick, left roll thin — just like the game!

  // =========================================================================
  // AMBIENT CELEBRATION FIREWORKS CANVAS (CALM — ONLY BURSTS ON CELEBRATIONS!)
  // =========================================================================
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let cw = 0, ch = 0;
  function resizeCanvas() { cw = canvas.width = window.innerWidth; ch = canvas.height = window.innerHeight; }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const sparks = [];
  function burstFireworks(nx, ny, count) {
    if (reducedMotion) return;
    const cx = cw * nx, cy = ch * ny;
    const palette = ['#ffd859', '#ff6b6b', '#52e39a', '#64b5f6', '#d88aff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const spd = 2.0 + Math.random() * 4.4;
      sparks.push({
        x: cx, y: cy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        life: 1.0, decay: 0.018 + Math.random() * 0.014,
        color: palette[i % palette.length], r: 2.5 + Math.random() * 3
      });
    }
  }
  function tickAmbient() {
    if (sparks.length > 0) {
      ctx.clearRect(0, 0, cw, ch);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vy += 0.08; s.vx *= 0.985; s.life -= s.decay;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = s.life;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fillStyle = s.color; ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (sparks.length === 0) ctx.clearRect(0, 0, cw, ch);
    }
    if (!reducedMotion) requestAnimationFrame(tickAmbient);
  }
  if (!reducedMotion) requestAnimationFrame(tickAmbient);

  // =========================================================================
  // PROLOGUE: SQUISHABLE PETS (ONLY ON TAP/HOVER — CALM AT REST!)
  // =========================================================================
  document.querySelectorAll('.squish-pet').forEach(pet => {
    pet.addEventListener('click', () => {
      pet.classList.remove('squishing');
      void pet.offsetWidth;
      pet.classList.add('squishing');
      setTimeout(() => pet.classList.remove('squishing'), 250);
      const pop = document.createElement('span');
      pop.className = 'pop-heart';
      pop.textContent = ['💛', '✨', '🐾', '💚'][Math.floor(Math.random() * 4)];
      pet.appendChild(pop);
      setTimeout(() => pop.remove(), 720);
    });
  });

  // =========================================================================
  // CHAPTER 01: LIVE AUTO-SOLVING PAPERCRAFT PUZZLE INSIDE PHONE!
  // =========================================================================
  const SPR = {
    LION: './assets/zoopuzzle/lion.png',
    LLAMA: './assets/zoopuzzle/llama.png',
    CROC: './assets/zoopuzzle/crocodile.png',
    FOX: './assets/zoopuzzle/fox.png',
    PENGUIN: './assets/zoopuzzle/penguin.png',
    RABBIT: './assets/zoopuzzle/rabbit.png',
    CAT: './assets/zoopuzzle/long-cat.png',
    PANDA: './assets/zoopuzzle/red-panda.png',
    ELEPH: './assets/zoopuzzle/elephant.png'
  };

  const puzzleGrid = document.getElementById('live-puzzle-grid');
  const puzzleTray = document.getElementById('live-puzzle-tray');
  const puzzleCountEl = document.getElementById('live-puzzle-count');

  const INITIAL_BOARD = () => [
    ['LION', 'LION', null],
    ['LLAMA', 'CROC', 'LION'],
    ['FOX', 'FOX', null],
    ['PENGUIN', 'FOX', 'RABBIT'],
    ['LLAMA', 'LLAMA', null],
    ['CROC', 'CROC', 'CAT'],
    ['PENGUIN', 'PENGUIN', null],
    ['PANDA', 'RABBIT', 'RABBIT'],
    ['CAT', 'CAT', 'ELEPH']
  ];
  const SOLVE_MOVES = [
    { fromCell: 1, fromSlot: 2, toCell: 0, toSlot: 2, kind: 'LION' },
    { fromCell: 3, fromSlot: 1, toCell: 2, toSlot: 2, kind: 'FOX' },
    { fromCell: 1, fromSlot: 0, toCell: 4, toSlot: 2, kind: 'LLAMA' },
    { fromCell: 3, fromSlot: 0, toCell: 6, toSlot: 2, kind: 'PENGUIN' }
  ];

  let boardState = INITIAL_BOARD();
  let solveStep = 0;
  let rescuedCount = 14;
  let puzzleRunning = false;

  function renderPuzzleBoard() {
    puzzleGrid.innerHTML = '';
    boardState.forEach((slots, ci) => {
      const cell = document.createElement('div');
      cell.className = 'p-cell';
      cell.dataset.ci = ci;
      slots.forEach((ani, si) => {
        if (ani) {
          const img = document.createElement('img');
          img.className = 'ani pixel';
          img.src = SPR[ani];
          img.alt = ani;
          img.dataset.si = si;
          cell.appendChild(img);
        } else {
          const sp = document.createElement('span');
          cell.appendChild(sp);
        }
      });
      puzzleGrid.appendChild(cell);
    });
    puzzleCountEl.textContent = `${rescuedCount}/18`;
  }
  renderPuzzleBoard();

  function runNextPuzzleMove() {
    if (reducedMotion) return;
    if (solveStep >= SOLVE_MOVES.length) {
      // Smoothly reset for continuous looping demo!
      boardState = INITIAL_BOARD();
      solveStep = 0;
      rescuedCount = 14;
      renderPuzzleBoard();
      setTimeout(runNextPuzzleMove, 1100);
      return;
    }
    const mv = SOLVE_MOVES[solveStep++];
    const cells = puzzleGrid.querySelectorAll('.p-cell');
    const srcCell = cells[mv.fromCell];
    const dstCell = cells[mv.toCell];
    if (!srcCell || !dstCell) return;

    const trayRect = puzzleTray.getBoundingClientRect();
    const srcEl = srcCell.children[mv.fromSlot];
    const dstEl = dstCell.children[mv.toSlot];
    if (!srcEl || !dstEl) return;

    const r1 = srcEl.getBoundingClientRect();
    const r2 = dstEl.getBoundingClientRect();

    // Hide source, spawn flying pixel animal gliding smoothly to destination pen!
    srcEl.style.opacity = '0';
    const flyer = document.createElement('img');
    flyer.src = SPR[mv.kind];
    flyer.className = 'flying-animal pixel';
    flyer.style.left = `${r1.left - trayRect.left}px`;
    flyer.style.top = `${r1.top - trayRect.top}px`;
    flyer.style.transform = 'scale(1.16) translateY(-10px)';
    puzzleTray.appendChild(flyer);

    requestAnimationFrame(() => {
      flyer.style.left = `${r2.left - trayRect.left}px`;
      flyer.style.top = `${r2.top - trayRect.top}px`;
      flyer.style.transform = 'scale(1) translateY(0)';
    });

    setTimeout(() => {
      flyer.remove();
      boardState[mv.fromCell][mv.fromSlot] = null;
      boardState[mv.toCell][mv.toSlot] = mv.kind;
      renderPuzzleBoard();

      const updatedDst = puzzleGrid.querySelectorAll('.p-cell')[mv.toCell];
      updatedDst.classList.add('match-flash');
      updatedDst.querySelectorAll('img.ani').forEach(im => im.classList.add('squish'));

      // Toast "+1 Rescued!"
      const dr = updatedDst.getBoundingClientRect();
      const tr = puzzleTray.getBoundingClientRect();
      const toast = document.createElement('div');
      toast.className = 'match-pop-toast';
      toast.textContent = '✨ +1 RESCUED!';
      toast.style.left = `${dr.left - tr.left + dr.width / 2}px`;
      toast.style.top = `${dr.top - tr.top + 14}px`;
      puzzleTray.appendChild(toast);
      setTimeout(() => toast.remove(), 880);

      setTimeout(() => {
        updatedDst.querySelectorAll('img.ani').forEach(im => im.classList.add('fly-out'));
        rescuedCount = Math.min(18, rescuedCount + 1);
        puzzleCountEl.textContent = `${rescuedCount}/18`;
      }, 280);

      setTimeout(() => {
        boardState[mv.toCell] = [null, null, null];
        renderPuzzleBoard();
        setTimeout(runNextPuzzleMove, 820);
      }, 620);
    }, 560);
  }

  // Left-side clickable mini rescue pen
  let penCount = 0, penAutoStarted = false;
  const slots = document.querySelectorAll('.pen-slot');
  const trayBtns = document.querySelectorAll('.tray-btn');
  const rescueBanner = document.getElementById('rescue-banner');
  function resetPen() {
    penCount = 0;
    slots.forEach(s => { s.innerHTML = ''; s.classList.remove('filled'); });
    trayBtns.forEach(b => { b.disabled = false; });
    rescueBanner.classList.remove('show');
  }
  function addLionToPen(btnIdx) {
    if (penCount >= 3) return;
    const slot = slots[penCount];
    const img = document.createElement('img');
    img.src = SPR.LION; img.alt = 'Lion'; img.className = 'pixel';
    slot.appendChild(img); slot.classList.add('filled');
    if (btnIdx !== undefined && trayBtns[btnIdx]) trayBtns[btnIdx].disabled = true;
    penCount++;
    if (penCount === 3) {
      setTimeout(() => { rescueBanner.classList.add('show'); burstFireworks(0.32, 0.54, 16); }, 380);
    }
  }
  trayBtns.forEach((btn, idx) => btn.addEventListener('click', () => addLionToPen(idx)));
  document.getElementById('demo-replay').addEventListener('click', () => {
    resetPen();
    setTimeout(() => addLionToPen(0), 200);
    setTimeout(() => addLionToPen(1), 560);
    setTimeout(() => addLionToPen(2), 920);
  });

  // =========================================================================
  // CHAPTER 02: LIVE ANIMATED 4-GIMMICK BREAKING SHOWCASE INSIDE PHONE!
  // =========================================================================
  const gPills = document.querySelectorAll('.gimmick-pill');
  const gCells = [0, 1, 2, 3].map(i => document.getElementById(`g-cell-${i}`));
  const gStatusBar = document.getElementById('g-status-bar');
  const gIce = document.getElementById('g-ice');
  const gIceTag = document.getElementById('g-ice-tag');
  const gBushL = document.getElementById('g-bush-l');
  const gBushR = document.getElementById('g-bush-r');
  const gBushTag = document.getElementById('g-bush-tag');
  const gDuoPair = document.getElementById('g-duo-pair');
  const gDuoTag = document.getElementById('g-duo-tag');
  const gLock = document.getElementById('g-lock');
  const gLockTag = document.getElementById('g-lock-tag');

  let gimmickIdx = 0;
  let gimmickTimer = null;
  let gimmickStarted = false;

  function resetAllGimmicks() {
    gIce.className = 'ice-overlay'; gIceTag.textContent = '❄️ 2';
    gBushL.className = 'bush-cover b-left'; gBushR.className = 'bush-cover b-right'; gBushTag.textContent = '🌿 Mystery';
    gDuoPair.className = 'duo-pair'; gDuoTag.textContent = '💖 Heart Duo';
    gLock.className = 'lock-overlay'; gLockTag.textContent = '🪙 100';
  }

  function playGimmickDemo(idx, autoContinue = true) {
    clearTimeout(gimmickTimer);
    gimmickIdx = idx;
    resetAllGimmicks();
    gPills.forEach((p, i) => p.classList.toggle('active', i === idx));
    gCells.forEach((c, i) => c.classList.toggle('spotlit', i === idx));
    gStatusBar.textContent = I18N[curLang].gStatus[idx];

    if (idx === 0) {
      // Crack Ice 2 -> 1 -> Shatter!
      setTimeout(() => { gIce.classList.add('cracked'); gIceTag.textContent = '❄️ 1'; }, 550);
      setTimeout(() => { gIce.classList.add('broken'); gIceTag.textContent = '✨ Ice Broken!'; }, 1250);
    } else if (idx === 1) {
      // Wiggle Mystery Bushes -> Pop open!
      setTimeout(() => { gBushL.classList.add('wiggle'); gBushR.classList.add('wiggle'); }, 350);
      setTimeout(() => { gBushL.classList.add('popped'); gBushR.classList.add('popped'); gBushTag.textContent = '✨ Revealed!'; }, 1150);
    } else if (idx === 2) {
      // Heart Duo slides together -> Rescued!
      setTimeout(() => { gDuoPair.classList.add('sliding'); }, 450);
      setTimeout(() => { gDuoPair.classList.add('cleared'); gDuoTag.textContent = '💖 Duo Match!'; }, 1200);
    } else if (idx === 3) {
      // Coin Lock unlocks!
      setTimeout(() => { gLock.classList.add('unlocked'); gLockTag.textContent = '🔓 Unlocked!'; }, 800);
    }

    if (autoContinue && !reducedMotion) {
      gimmickTimer = setTimeout(() => playGimmickDemo((idx + 1) % 4, true), 2700);
    }
  }
  gPills.forEach((pill, i) => pill.addEventListener('click', () => playGimmickDemo(i, true)));

  // =========================================================================
  // CHAPTER 03: LIVING ENGLISH VILLAGE + IN-PHONE PETALS & FIREWORKS!
  // =========================================================================
  const vImgs = document.querySelectorAll('.village-stack img.v-bg');
  const vTabs = document.querySelectorAll('.stage-tab');
  const vBar = document.getElementById('growth-bar-fill');
  const vCap = document.getElementById('stage-caption');
  const fwBadge = document.getElementById('firework-badge');
  const vCanvas = document.getElementById('village-fx-canvas');
  const vCtx = vCanvas.getContext('2d');
  vCanvas.width = 284; vCanvas.height = 504;

  const petals = Array.from({ length: 16 }, () => ({
    x: Math.random() * 284, y: Math.random() * 504,
    vx: 0.35 + Math.random() * 0.45, vy: 0.45 + Math.random() * 0.55,
    r: 2.2 + Math.random() * 2.2, phase: Math.random() * 6.28
  }));
  const vSparks = [];
  let vCycleTimer = null;
  let villageAutoStarted = false;

  function burstVillageFirework(cx, cy) {
    const cols = ['#ffd859', '#ff6f91', '#5ce1e6', '#72f0ad', '#ffffff'];
    for (let i = 0; i < 26; i++) {
      const a = (Math.PI * 2 * i) / 26 + (Math.random() - 0.5) * 0.2;
      const sp = 1.2 + Math.random() * 2.6;
      vSparks.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color: cols[i % cols.length] });
    }
  }

  function tickVillageCanvas() {
    vCtx.clearRect(0, 0, 284, 504);
    // Soft drifting pink cherry blossom petals inside the village phone!
    for (const p of petals) {
      p.x += p.vx + Math.sin(p.phase) * 0.25;
      p.y += p.vy; p.phase += 0.04;
      if (p.y > 512) { p.y = -8; p.x = Math.random() * 260; }
      if (p.x > 292) p.x = -8;
      vCtx.save();
      vCtx.translate(p.x, p.y);
      vCtx.rotate(p.phase);
      vCtx.fillStyle = 'rgba(255, 198, 214, 0.85)';
      vCtx.beginPath(); vCtx.ellipse(0, 0, p.r * 1.4, p.r * 0.75, 0, 0, Math.PI * 2); vCtx.fill();
      vCtx.restore();
    }
    // In-phone bridge fireworks bursts on Lv.51!
    for (let i = vSparks.length - 1; i >= 0; i--) {
      const s = vSparks[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.04; s.life -= 0.022;
      if (s.life <= 0) { vSparks.splice(i, 1); continue; }
      vCtx.globalAlpha = s.life;
      vCtx.fillStyle = s.color;
      vCtx.beginPath(); vCtx.arc(s.x, s.y, 2.6 * s.life, 0, Math.PI * 2); vCtx.fill();
    }
    vCtx.globalAlpha = 1;
    if (!reducedMotion) requestAnimationFrame(tickVillageCanvas);
  }
  if (!reducedMotion) requestAnimationFrame(tickVillageCanvas);

  function updateVillageUI(idx, fire) {
    activeVillageStage = idx;
    vImgs.forEach((im, i) => im.classList.toggle('active', i === idx));
    vTabs.forEach((tb, i) => tb.classList.toggle('active', i === idx));
    vBar.style.width = `${(idx + 1) * 25}%`;
    vCap.textContent = I18N[curLang].vTabs[idx].cap;
    fwBadge.classList.toggle('show', idx === 2);
    if (fire && idx === 2) {
      burstVillageFirework(110, 120);
      setTimeout(() => burstVillageFirework(180, 145), 280);
      setTimeout(() => burstVillageFirework(145, 95), 580);
      burstFireworks(0.7, 0.34, 24);
    }
  }
  vTabs.forEach((tab, i) => tab.addEventListener('click', () => {
    clearInterval(vCycleTimer);
    updateVillageUI(i, true);
  }));

  // =========================================================================
  // CHAPTER 04: REAL IN-GAME HORIZONTAL DRAG-AND-ROLL PARCHMENT SCROLL DEX!
  // =========================================================================
  const scrollWindow = document.getElementById('scroll-window');
  const scrollTrack = document.getElementById('scroll-track');
  const leftRoll = document.getElementById('left-roll');
  const rightRoll = document.getElementById('right-roll');
  const capLT = document.getElementById('cap-lt');
  const capLB = document.getElementById('cap-lb');
  const capRT = document.getElementById('cap-rt');
  const capRB = document.getElementById('cap-rb');
  const dexCards = document.querySelectorAll('.rare-card');

  let totalRollAngle = 0;
  let scrollHasInteracted = false;
  let peekDone = false;

  function buildScrollPages() {
    const t = I18N[curLang];
    scrollTrack.innerHTML = '';
    t.dexEntries.forEach((entry, idx) => {
      const page = document.createElement('article');
      page.className = 'dex-page';
      const pct = Math.round(((idx + 1) / 5) * 68 + 18);
      let slotsHtml = '';
      for (let ti = 0; ti < 5; ti++) {
        const isLit = entry.lit.includes(ti);
        slotsHtml += `<div class="mini-tier-slot ${isLit ? 'lit' : ''}" style="--sc:${tierColors[ti]};--sg:${tierGlows[ti]};">
          <img class="pixel" src="${dexSprites[idx]}" alt="">
          <span>${t.tiers[ti]}</span>
        </div>`;
      }
      page.innerHTML = `
        <div class="dex-page-top">
          <span>${t.dexHeader}</span>
          <div class="dex-prog-bar"><div class="dex-prog-fill" style="width:${pct}%"></div></div>
          <span>${idx + 1} / 5</span>
        </div>
        <div class="dex-page-body">
          <div class="dex-portrait-box"><img class="pixel" src="${dexSprites[idx]}" alt="${entry.name}"></div>
          <div class="dex-info">
            <div class="dex-badges">
              <span class="dex-no">${entry.no}</span>
              <span class="dex-tier" style="background:${entry.color};">${t.tiers[entry.tier]}</span>
            </div>
            <h3>${entry.name}</h3>
            <p>${entry.bio}</p>
          </div>
        </div>
        <div class="dex-page-slots">${slotsHtml}</div>`;
      scrollTrack.appendChild(page);
    });
  }

  function updateRollers(progressFloat, extraAngle = 0) {
    // Page 0 -> left thin (18px), right thick (52px); Page 4 -> left thick (52px), right thin (18px)
    const p = Math.max(0, Math.min(4, progressFloat)) / 4;
    const lw = Math.round(18 + p * 34);
    const rw = Math.round(52 - p * 34);
    leftRoll.style.width = `${lw}px`;
    rightRoll.style.width = `${rw}px`;
    const deg = p * 540 + extraAngle;
    [capLT, capLB, capRT, capRB].forEach(svg => {
      if (svg) svg.style.transform = `rotate(${deg}deg)`;
    });
  }

  function goToDexPage(idx, userAction = false) {
    if (userAction) scrollHasInteracted = true;
    activeDexIndex = Math.max(0, Math.min(4, idx));
    scrollTrack.classList.remove('dragging');
    scrollTrack.style.transform = `translateX(-${activeDexIndex * 100}%)`;
    dexCards.forEach((c, i) => c.classList.toggle('active', i === activeDexIndex));
    updateRollers(activeDexIndex);
  }

  // Real horizontal pointer drag with 1:1 follow, rotating spirals & snap-to-page!
  let dragStartX = 0, dragDeltaX = 0, isDragging = false;
  scrollWindow.addEventListener('pointerdown', (e) => {
    isDragging = true;
    scrollHasInteracted = true;
    dragStartX = e.clientX;
    dragDeltaX = 0;
    scrollTrack.classList.add('dragging');
    scrollWindow.setPointerCapture(e.pointerId);
  });
  scrollWindow.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    dragDeltaX = e.clientX - dragStartX;
    const w = Math.max(200, scrollWindow.clientWidth);
    const rawProgress = activeDexIndex - (dragDeltaX / w);
    const clamped = Math.max(-0.2, Math.min(4.2, rawProgress));
    scrollTrack.style.transform = `translateX(${-clamped * 100}%)`;
    updateRollers(clamped, -dragDeltaX * 0.35);
  });
  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    const w = Math.max(200, scrollWindow.clientWidth);
    if (dragDeltaX < -w * 0.18 && activeDexIndex < 4) activeDexIndex++;
    else if (dragDeltaX > w * 0.18 && activeDexIndex > 0) activeDexIndex--;
    goToDexPage(activeDexIndex, true);
  }
  scrollWindow.addEventListener('pointerup', endDrag);
  scrollWindow.addEventListener('pointercancel', endDrag);

  dexCards.forEach((card, i) => card.addEventListener('click', () => goToDexPage(i, true)));

  // =========================================================================
  // LANGUAGE APPLICATION
  // =========================================================================
  function applyLang(lang) {
    if (!I18N[lang]) return;
    curLang = lang;
    document.documentElement.lang = lang;
    const t = I18N[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (t[k] !== undefined) el.innerHTML = t[k];
    });
    document.querySelectorAll('[data-shot]').forEach(img => {
      const slug = img.getAttribute('data-shot');
      img.src = `./assets/zoopuzzle/shot-${lang}-${slug}.webp`;
    });
    document.querySelectorAll('.lang-switch button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.querySelectorAll('.squish-pet span').forEach((sp, i) => {
      if (t.pets[i]) sp.textContent = t.pets[i];
    });
    document.querySelectorAll('.stage-tab').forEach((tab, i) => {
      const item = t.vTabs[i];
      if (!item) return;
      tab.querySelector('strong').textContent = item.lv;
      tab.querySelector('span').textContent = item.name;
    });
    document.querySelectorAll('.rare-card').forEach((card, i) => {
      const e = t.dexEntries[i];
      card.querySelector('.rare-pill').textContent = t.tiers[e.tier];
      card.querySelector('strong').textContent = e.short;
    });
    gStatusBar.textContent = t.gStatus[gimmickIdx];
    updateVillageUI(activeVillageStage, false);
    buildScrollPages();
    goToDexPage(activeDexIndex, false);
  }

  // =========================================================================
  // SCROLL STORY ENGINE: THEME SHIFT, REVEALS & CHAPTER AUTO-PLAY
  // =========================================================================
  const chapters = Array.from(document.querySelectorAll('.story-chapter'));
  const dots = Array.from(document.querySelectorAll('.chapter-dot'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-sec]'));
  const progressFill = document.getElementById('progress-fill');
  const raceWidget = document.getElementById('race-widget');
  let activeTheme = 'prologue';

  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in-view'); });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

  function activateChapter(secEl) {
    if (!secEl) return;
    const theme = secEl.dataset.theme;
    if (theme && theme !== activeTheme) {
      document.body.className = `theme-${theme}`;
      activeTheme = theme;
      dots.forEach(d => d.classList.toggle('active', d.dataset.target === secEl.id));
      navLinks.forEach(a => a.classList.toggle('active', a.dataset.sec === secEl.id));
    }
    secEl.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));

    if (secEl.id === 'ch1') {
      if (!puzzleRunning) { puzzleRunning = true; setTimeout(runNextPuzzleMove, 500); }
      if (!penAutoStarted) {
        penAutoStarted = true;
        setTimeout(() => addLionToPen(0), 300);
        setTimeout(() => addLionToPen(1), 760);
        setTimeout(() => addLionToPen(2), 1220);
      }
    }
    if (secEl.id === 'ch2' && !gimmickStarted) {
      gimmickStarted = true;
      playGimmickDemo(0, true);
    }
    if (secEl.id === 'ch3' && !villageAutoStarted) {
      villageAutoStarted = true;
      let step = 0;
      vCycleTimer = setInterval(() => {
        step = (step + 1) % 4;
        updateVillageUI(step, true);
      }, 2800);
    }
    if (secEl.id === 'ch4' && !peekDone && !reducedMotion) {
      peekDone = true;
      // Authentic in-game 2-second idle peek hint showing horizontal roll!
      setTimeout(() => {
        if (scrollHasInteracted || isDragging) return;
        scrollTrack.style.transform = `translateX(-${activeDexIndex * 100 + 14}%)`;
        updateRollers(activeDexIndex + 0.14, 36);
        setTimeout(() => {
          if (!scrollHasInteracted && !isDragging) goToDexPage(activeDexIndex, false);
        }, 620);
      }, 1400);
    }
    if (secEl.id === 'ch5') {
      raceWidget.classList.add('racing');
    }
  }

  const chObs = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) activateChapter(en.target); });
  }, { threshold: 0.36 });
  chapters.forEach(c => chObs.observe(c));

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
  applyLang(curLang);

  window.addEventListener('scroll', () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    progressFill.style.width = `${pct}%`;
  }, { passive: true });

  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, target.offsetTop);
      activateChapter(target);
      requestAnimationFrame(() => { document.documentElement.style.scrollBehavior = ''; });
    }
  }
})();
