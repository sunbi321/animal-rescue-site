(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // MULTILINGUAL DICTIONARY (EN DEFAULT + KO / JA OPTIONAL)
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
      ch1Lead: 'Drag or tap any long animal into an open slot. When three matching friends unite in the same pen, they squish with joy and hop straight onto the rescue truck.',
      s1t: 'Pick up & slide naturally', s1d: 'Smooth one-hand sorting designed to feel responsive and effortless.',
      s2t: 'Squish three matching friends', s2d: 'Three identical animals bounce together and clear the pen instantly.',
      s3t: 'Waiting animals step right up', s3d: 'Keep clearing pens to rescue every friend waiting in the queue.',
      liveDemoNote: 'Live 60fps gameplay preview running inside the phone',
      ch2Kicker: 'CHAPTER 02 · 10+ SPECIAL GIMMICKS',
      ch2Title: 'Deeper in the woods,<br><em>clever surprises await!</em>',
      ch2Lead: 'Every stage introduces fresh tactical twists — shatter icy pens, burst mystery bushes, slide heart-linked duos together, and unlock sealed gates.',
      g1t: 'Frozen Ice', g1d: 'Rescue nearby animals to crack and shatter thick ice.',
      g2t: 'Mystery Bushes', g2d: 'Burst leafy ? bushes open to reveal hidden friends.',
      g3t: 'Heart Duos', g3d: 'Heart-linked buddies leap together as one pair.',
      g4t: 'Timed & Coin Locks', g4d: 'Hit rescue goals or pay coins to unlock new pens.',
      gStatus: [
        '❄️ Cracking Frozen Ice (2 → 1 → Shatter!)',
        '🌿 Popping Mystery Bushes (? → Revealed!)',
        '💖 Heart Duo Leaping Together → Match!',
        '🔓 Unlocking Coin Gate → Pen Opened!'
      ],
      ch3Kicker: 'CHAPTER 03 · 80-STAGE GROWING VILLAGE',
      ch3Title: 'From a tiny sprout to<br><em>a living forest village!</em>',
      ch3Lead: 'Start with a single baby acorn sprout. Clear stages to watch acorn homes grow, bridges open with real fireworks at Lv.51 & Lv.75, and your waterwheel & animal neighbors come alive.',
      vTabs: [
        { lv: 'Lv. 1', name: 'Baby Sprout', cap: '🌱 Your cozy journey begins with a single baby acorn sprout.' },
        { lv: 'Lv. 16', name: 'Growing Homes', cap: '🌰 Acorn houses steadily grow taller as you rescue more friends.' },
        { lv: 'Lv. 51', name: 'Bridge & Fireworks', cap: '🎆 Real in-game fireworks celebrate the new river bridge!' },
        { lv: 'Lv. 80', name: 'Full Village', cap: '🏡 Spinning waterwheel, flickering campfire & strolling friends in full bloom!' }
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
      ch5Lead: 'Pure skill, zero luck gap. Watch your rival\'s live mini-board at the top while you race through the exact same layout below to finish first!',
      arenaSeed: '⚔️ IDENTICAL BOARD · LIVE DUEL', battleRestart: 'Restart Race ↻',
      raceYou: 'You · ForestCrew', raceRival: 'Rival · PaperBoat', shortYou: 'YOU', shortRival: 'RIVAL',
      ab1: '🎯 Identical Starting Board', ab2: '👀 Live Rival Mini-Map', ab3: '⚡ Pure Speed & Strategy',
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
      ch1Lead: '같은 동물 3마리가 한 칸에 모이면 기분 좋게 찌그러지며 구조 완료! 한 손 조작으로 누구나 10초 만에 푹 빠지는 부드러운 손맛을 느껴보세요.',
      s1t: '부드럽게 집어 빈 칸으로 이동', s1d: '직관적인 한 손 조작으로 원하는 칸에 자연스럽게 옮겨요.',
      s2t: '3마리가 모이면 찌그러지며 구조', s2d: '같은 동물 3마리가 모이면 반짝이며 구조 트럭으로 탑승해요.',
      s3t: '기다리던 친구들이 이어서 등장', s3d: '빈 칸이 생길수록 대기 중인 친구들이 올라와 끊김 없이 이어져요.',
      liveDemoNote: '폰 화면 안에서 60fps 라이브 퍼즐이 실시간 재생 중',
      ch2Kicker: 'CHAPTER 02 · 10종+ 특수 기믹',
      ch2Title: '숲속 깊은 곳엔<br><em>다채로운 기믹이 가득!</em>',
      ch2Lead: '단순한 3매치를 넘어 얼음 깨기, 물음표 수풀, 하트 단짝, 코인 자물쇠까지 매 스테이지 새로운 전략이 펼쳐집니다.',
      g1t: '얼음 칸', g1d: '주변 동물을 구조해 차가운 얼음을 산산조각 깨뜨리세요.',
      g2t: '물음표 수풀', g2d: '풀숲을 톡 터뜨려 숨어있는 친구를 찾아내세요.',
      g3t: '하트 단짝', g3d: '하트로 이어진 단짝 친구들은 함께 날아 이동해요.',
      g4t: '시간·코인 자물쇠', g4d: '목표를 달성하거나 코인으로 잠긴 칸을 열어보세요.',
      gStatus: [
        '❄️ 얼음 깨기 (2 → 1 → 와장창!)',
        '🌿 물음표 수풀 터뜨리기 (? → 친구 등장!)',
        '💖 하트 단짝 함께 점프 → 매치 완료!',
        '🔓 코인 자물쇠 해제 → 새 칸 오픈!'
      ],
      ch3Kicker: 'CHAPTER 03 · 80스테이지 성장 마을',
      ch3Title: '작은 도토리 새싹이<br><em>살아있는 숲속 마을로!</em>',
      ch3Lead: '처음엔 아기 새싹 하나뿐이던 숲이 스테이지를 깰수록 도토리 집으로 자라고, 51·75스테이지에서는 실제 불꽃놀이와 함께 새 다리가 열립니다.',
      vTabs: [
        { lv: 'Lv. 1', name: '아기 새싹', cap: '🌱 아기 도토리 새싹 하나에서 평화로운 이야기가 시작돼요.' },
        { lv: 'Lv. 16', name: '자라는 집', cap: '🌰 스테이지를 깰수록 도토리 집이 쑥쑥 자라나 문이 생겨요.' },
        { lv: 'Lv. 51', name: '다리 개통 🎆', cap: '🎆 실제 게임 속 불꽃놀이와 함께 강 건너 동쪽 다리가 열려요!' },
        { lv: 'Lv. 80', name: '완성된 마을', cap: '🏡 돌아가는 물레방아, 모닥불, 산책하는 동물들까지 살아있는 숲속 마을!' }
      ],
      fwBadge: '🎆 다리 개통 불꽃놀이!',
      ch4Kicker: 'CHAPTER 04 · 양피지 두루마리 희귀 도감',
      ch4Title: '두루마리를 옆으로 넘기면<br><em>5등급 희귀 친구들이 반짝!</em>',
      ch4Lead: '게임처럼 양피지 두루마리를 좌우로 끌어보세요! 양쪽 두루마리가 감기고 풀리며 5등급 희귀 친구들의 이야기를 볼 수 있어요.',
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
      ch5Lead: '운이 아닌 순수 실력 승부! 위쪽 상대 보드를 실시간으로 지켜보며 완전히 똑같은 보드에서 누가 더 빨리 동물들을 구조하는지 겨뤄보세요.',
      arenaSeed: '⚔️ 동일 보드 · 실시간 대결', battleRestart: '다시 대결 ↻',
      raceYou: '나 · 숲속구조대', raceRival: '상대 · 종이배', shortYou: '나', shortRival: '상대',
      ab1: '🎯 100% 동일한 보드 배치', ab2: '👀 실시간 상대 미니 보드', ab3: '⚡ 순수 스피드·전략 대결',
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
      s1t: 'スムーズにつかんで移動', s1d: '片手で直感的に動物を空きスペースへ運べます。',
      s2t: '3匹そろえばむぎゅっと救助', s2d: '同じ動物が3匹そろうと弾けてトラックに乗ります。',
      s3t: '待っている仲間がすぐ登場', s3d: 'どんどん救助して列に並ぶ仲間をみんな助けよう。',
      liveDemoNote: 'スマホ画面内で60fpsライブプレイを再生中',
      ch2Kicker: 'CHAPTER 02 · 10種以上の特殊ギミック',
      ch2Title: '森の奥には<br><em>多彩なギミックがいっぱい！</em>',
      ch2Lead: '氷ブロック、ハテナ茂み、ハートペア、タイムロックまで！新しいギミックは丁寧なチュートリアル付きで楽しく攻略できます。',
      g1t: '氷ブロック', g1d: 'まわりの動物を救助して冷たい氷を割ろう。',
      g2t: 'ハテナ茂み', g2d: '茂みをポンと開けて隠れた動物を見つけよう。',
      g3t: 'ハートペア', g3d: '仲良しペアは一緒にジャンプして移動するよ。',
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
        { lv: 'Lv. 51', name: '橋が開通 🎆', cap: '🎆 ゲーム内の打ち上げ花火とともに新しい橋がオープン！' },
        { lv: 'Lv. 80', name: '完成した村', cap: '🏡 回る水車、焚き火、散歩する仲間たちが暮らす森の村！' }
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
      ch5Lead: 'ライバルとまったく同じ盤面でスタート！上部の相手盤面を見ながら、誰より速くすべての動物をレスキューしよう。',
      arenaSeed: '⚔️ 同一盤面 · リアルタイム対決', battleRestart: 'リマッチ ↻',
      raceYou: 'あなた · 森の救助隊', raceRival: 'ライバル · 紙ふね', shortYou: 'あなた', shortRival: '相手',
      ab1: '🎯 完全同一の初期配置', ab2: '👀 リアルタイム相手盤面', ab3: '⚡ 純粋なスピード勝負',
      epiKicker: '✨ EPILOGUE · さあ、森の冒険へ出かけよう',
      epiTitle: 'のっぽな仲間たちが<br><em>あなたを待っています</em>',
      epiLead: 'iOS・Androidで無料ダウンロード。あなただけの森の村とレア動物図鑑を完成させよう！',
      qrTitle: 'スマホでQRをスキャン', qrDesc: 'カメラで読み取るとApp Store / Google Playへ自動移動します。',
      footSupport: 'サポート', footPrivacy: 'プライバシーポリシー', footDelete: 'アカウント削除',
      pets: ['ライオン', 'ラマ', 'ワニ', 'ながねこ', 'キツネ', 'レッサーパンダ']
    }
  };

  let curLang = 'en';
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang && I18N[urlLang]) curLang = urlLang;

  // =========================================================================
  // PRELOAD ALL PIXEL ANIMAL SPRITES FOR 60FPS RETINA CANVASES
  // =========================================================================
  const SPR_URLS = {
    LION: './assets/zoopuzzle/lion.png',
    LLAMA: './assets/zoopuzzle/llama.png',
    CROC: './assets/zoopuzzle/crocodile.png',
    FOX: './assets/zoopuzzle/fox.png',
    PENGUIN: './assets/zoopuzzle/penguin.png',
    RABBIT: './assets/zoopuzzle/rabbit.png',
    CAT: './assets/zoopuzzle/long-cat.png',
    PANDA: './assets/zoopuzzle/red-panda.png',
    ELEPH: './assets/zoopuzzle/elephant.png',
    FLAMINGO: './assets/zoopuzzle/flamingo.png',
    TIGER: './assets/zoopuzzle/tiger.png',
  };
  const IMGS = {};
  Object.entries(SPR_URLS).forEach(([k, url]) => {
    const im = new Image();
    im.src = url;
    IMGS[k] = im;
  });

  // Helper drawing utilities (Retina 600x1160 space)
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawSprite(ctx, key, cx, bottomY, targetH, sx = 1, sy = 1, rot = 0, alpha = 1, maxW = 0) {
    const im = IMGS[key];
    if (!im || !im.complete || !im.naturalWidth) return;
    let h = targetH;
    let w = (im.naturalWidth / im.naturalHeight) * h;
    if (maxW > 0 && w > maxW) {
      const ratio = maxW / w;
      w = maxW;
      h = h * ratio;
    }
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, bottomY);
    if (rot) ctx.rotate(rot);
    ctx.scale(sx, sy);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(im, -w / 2, -h, w, h);
    ctx.restore();
  }
  function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function springSquish(p) {
    // p in [0..1] -> bouncy landing squish!
    if (p < 0.35) {
      const k = p / 0.35;
      return [1 + 0.28 * Math.sin(k * Math.PI * 0.5), 1 - 0.26 * Math.sin(k * Math.PI * 0.5)];
    }
    const k = (p - 0.35) / 0.65;
    const damp = Math.exp(-4.2 * k) * Math.cos(k * Math.PI * 2.2);
    return [1 + 0.22 * damp, 1 - 0.2 * damp];
  }

  function drawPapercraftBackdrop(ctx, W, H, t, palette) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, palette.sky0);
    g.addColorStop(0.45, palette.sky1);
    g.addColorStop(1, palette.hill2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Gentle drifting paper clouds
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    const clouds = [[110, 175, 42], [440, 148, 36], [285, 212, 28]];
    clouds.forEach(([bx, by, r], i) => {
      const cx = ((bx + t * (5 + i * 2.5)) % (W + 140)) - 70;
      ctx.beginPath();
      ctx.arc(cx, by, r, 0, Math.PI * 2);
      ctx.arc(cx - r * 0.8, by + 8, r * 0.72, 0, Math.PI * 2);
      ctx.arc(cx + r * 0.85, by + 10, r * 0.68, 0, Math.PI * 2);
      ctx.fill();
    });

    // Layered rolling paper hills
    ctx.fillStyle = palette.hill0;
    ctx.beginPath(); ctx.ellipse(180, 620, 420, 210, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = palette.hill1;
    ctx.beginPath(); ctx.ellipse(460, 760, 440, 260, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = palette.hill2;
    ctx.beginPath(); ctx.ellipse(260, 1020, 520, 290, 0, 0, Math.PI * 2); ctx.fill();
  }

  function drawHud(ctx, W, lvText, timerText, countText, popScale = 1) {
    // Top cream HUD pill
    rr(ctx, 28, 34, 464, 72, 36);
    ctx.fillStyle = 'rgba(255,253,247,0.95)';
    ctx.shadowColor = 'rgba(20,44,30,0.12)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    rr(ctx, 40, 46, 114, 48, 24);
    ctx.fillStyle = '#f2ece0'; ctx.fill();
    ctx.fillStyle = '#26382d'; ctx.font = '800 24px "Segoe UI", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(lvText, 97, 71);

    rr(ctx, 168, 46, 174, 48, 24);
    ctx.fillStyle = '#2a332e'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.fillText(timerText, 255, 71);

    ctx.save();
    ctx.translate(416, 70);
    ctx.scale(popScale, popScale);
    rr(ctx, -62, -24, 124, 48, 24);
    ctx.fillStyle = '#2a332e'; ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.fillText(countText, 0, 1);
    ctx.restore();

    // Pause coral button
    ctx.beginPath(); ctx.arc(536, 70, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#e8694a'; ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(524, 56, 8, 28); ctx.fillRect(540, 56, 8, 28);
  }

  function drawToolbar(ctx, W) {
    rr(ctx, 28, 1028, W - 56, 84, 28);
    ctx.fillStyle = 'rgba(255,253,247,0.95)'; ctx.fill();
    rr(ctx, 44, 1044, 134, 52, 26);
    ctx.fillStyle = '#222c26'; ctx.fill();
    ctx.fillStyle = '#ffd954'; ctx.font = '800 22px "Segoe UI", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('● 1280', 111, 1071);

    const btns = [['Undo', 248], ['Shuffle', 378], ['Magnet', 502]];
    btns.forEach(([label, cx]) => {
      rr(ctx, cx - 54, 1044, 108, 52, 18);
      ctx.fillStyle = '#f2ece0'; ctx.fill();
      ctx.fillStyle = '#394b40'; ctx.font = '800 19px "Segoe UI", sans-serif';
      ctx.fillText(label, cx, 1071);
    });
  }

  // =========================================================================
  // ENGINE 1 (CH.01): SILKY 60FPS PAPERCRAFT MATCH-3 SOLVER CANVAS
  // =========================================================================
  const pCanvas = document.getElementById('puzzle-canvas');
  const pCtx = pCanvas.getContext('2d');
  const PW = 600, PH = 1160;

  const P_BASE = () => [
    ['LION', 'LION', null],     ['LLAMA', 'CROC', 'LION'],  ['FOX', 'FOX', null],
    ['PENGUIN', 'FOX', 'RABBIT'], ['LLAMA', 'LLAMA', null], ['CROC', 'CROC', 'CAT'],
    ['PENGUIN', 'PENGUIN', null], ['PANDA', 'RABBIT', 'RABBIT'], ['CAT', 'CAT', 'ELEPH']
  ];
  const P_REFILLS = [
    ['RABBIT', 'PANDA', 'ELEPH'],
    ['CROC', 'CAT', 'LION'],
    ['FOX', 'TIGER', 'FLAMINGO'],
    ['LLAMA', 'ELEPH', 'PANDA'],
  ];
  const P_SCRIPT = [
    { fc: 1, fs: 2, tc: 0, ts: 2, k: 'LION' },
    { fc: 3, fs: 1, tc: 2, ts: 2, k: 'FOX' },
    { fc: 1, fs: 0, tc: 4, ts: 2, k: 'LLAMA' },
    { fc: 3, fs: 0, tc: 6, ts: 2, k: 'PENGUIN' },
  ];

  let pBoard = P_BASE();
  let pStep = 0, pPhase = 'wait', pPhaseT = 0, pCount = 14, pHudPop = 1;
  const pParticles = [];
  const pToasts = [];

  function cellGeom(ci) {
    const col = ci % 3, row = Math.floor(ci / 3);
    const x = 52 + col * 170;
    const y = 264 + row * 234;
    return { x, y, w: 156, h: 214 };
  }
  function slotPos(ci, si) {
    const g = cellGeom(ci);
    return { cx: g.x + 30 + si * 48, by: g.y + g.h - 24 };
  }

  function spawnSparkles(arr, cx, cy, count, colors) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = 2.4 + Math.random() * 5.2;
      arr.push({
        x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 1.5,
        life: 1, decay: 0.02 + Math.random() * 0.015,
        r: 4 + Math.random() * 5, col: colors[i % colors.length], rot: Math.random() * 6
      });
    }
  }

  function stepPuzzleEngine(dt, nowSec) {
    pPhaseT += dt;
    if (pHudPop > 1) pHudPop = Math.max(1, pHudPop - dt * 1.6);

    const mv = P_SCRIPT[pStep % P_SCRIPT.length];
    if (pPhase === 'wait' && pPhaseT > 0.65) {
      pPhase = 'crouch'; pPhaseT = 0;
    } else if (pPhase === 'crouch' && pPhaseT > 0.16) {
      pPhase = 'fly'; pPhaseT = 0;
    } else if (pPhase === 'fly' && pPhaseT > 0.54) {
      pBoard[mv.fc][mv.fs] = null;
      pBoard[mv.tc][mv.ts] = mv.k;
      pPhase = 'land'; pPhaseT = 0;
    } else if (pPhase === 'land' && pPhaseT > 0.34) {
      pPhase = 'celebrate'; pPhaseT = 0;
      const g = cellGeom(mv.tc);
      spawnSparkles(pParticles, g.x + g.w / 2, g.y + g.h / 2, 18, ['#ffd859', '#38d37d', '#ffffff', '#72f0ad']);
      pToasts.push({ x: g.x + g.w / 2, y: g.y + 42, txt: '+1 RESCUED!', life: 1 });
      pCount = Math.min(18, pCount + 1);
      pHudPop = 1.24;
    } else if (pPhase === 'celebrate' && pPhaseT > 0.48) {
      // Smoothly bring in next waiting friends so board stays lush & alive!
      pBoard[mv.tc] = P_REFILLS[pStep % P_REFILLS.length].slice();
      pPhase = 'refill'; pPhaseT = 0;
    } else if (pPhase === 'refill' && pPhaseT > 0.42) {
      pStep++;
      if (pStep >= P_SCRIPT.length) {
        pStep = 0; pBoard = P_BASE(); pCount = 14;
      }
      pPhase = 'wait'; pPhaseT = 0;
    }

    // Draw background + HUD + tray
    drawPapercraftBackdrop(pCtx, PW, PH, nowSec, {
      sky0: '#d4ecdd', sky1: '#eef8f1', hill0: '#b7dac4', hill1: '#86b599', hill2: '#609075'
    });
    drawHud(pCtx, PW, 'Lv. 5', '⏱ 04:52', `${pCount}/18`, pHudPop);

    rr(pCtx, 32, 240, 536, 742, 34);
    pCtx.fillStyle = 'rgba(182, 215, 195, 0.94)';
    pCtx.shadowColor = 'rgba(24,52,36,0.16)'; pCtx.shadowBlur = 24; pCtx.shadowOffsetY = 12;
    pCtx.fill();
    pCtx.shadowColor = 'transparent';

    // Draw 9 papercraft cells
    for (let ci = 0; ci < 9; ci++) {
      const g = cellGeom(ci);
      const isFlash = (pPhase === 'celebrate' && mv.tc === ci);
      rr(pCtx, g.x, g.y, g.w, g.h, 24);
      const cg = pCtx.createLinearGradient(0, g.y, 0, g.y + g.h);
      cg.addColorStop(0, '#fffef9'); cg.addColorStop(1, '#f4ecd5');
      pCtx.fillStyle = cg; pCtx.fill();
      pCtx.lineWidth = isFlash ? 6 : 4;
      pCtx.strokeStyle = isFlash ? '#27b867' : '#d8cea9';
      pCtx.stroke();

      // Subtle paper floor shelf
      rr(pCtx, g.x + 12, g.y + g.h - 26, g.w - 24, 10, 5);
      pCtx.fillStyle = 'rgba(190, 174, 130, 0.32)'; pCtx.fill();

      // Draw animals in slots
      for (let si = 0; si < 3; si++) {
        const ani = pBoard[ci][si];
        if (!ani) continue;
        if (pPhase === 'fly' && ci === mv.fc && si === mv.fs) continue;
        const pos = slotPos(ci, si);
        let sx = 1, sy = 1, alpha = 1, dy = 0;
        if (pPhase === 'crouch' && ci === mv.fc && si === mv.fs) {
          const k = pPhaseT / 0.16;
          sx = 1 + 0.16 * k; sy = 1 - 0.14 * k;
        } else if (pPhase === 'land' && ci === mv.tc && si === mv.ts) {
          [sx, sy] = springSquish(Math.min(1, pPhaseT / 0.34));
        } else if (pPhase === 'celebrate' && ci === mv.tc) {
          const k = pPhaseT / 0.48;
          if (k < 0.45) {
            const j = k / 0.45;
            sx = 1 + 0.28 * Math.sin(j * Math.PI);
            sy = 1 - 0.24 * Math.sin(j * Math.PI);
          } else {
            const j = (k - 0.45) / 0.55;
            dy = -70 * j * j;
            sx = 1 - 0.35 * j; sy = 1 + 0.22 * j;
            alpha = 1 - j;
          }
        } else if (pPhase === 'refill' && ci === mv.tc) {
          const k = Math.min(1, pPhaseT / 0.42);
          const e = easeInOut(k);
          dy = (1 - e) * 32;
          alpha = e;
          [sx, sy] = k > 0.55 ? springSquish((k - 0.55) / 0.45) : [0.92, 1.08];
        }
        drawSprite(pCtx, ani, pos.cx, pos.by + dy, 130, sx, sy, 0, alpha, 48);
      }
    }

    // Draw flying parabolic animal with dynamic ground shadow!
    if (pPhase === 'fly') {
      const k = easeInOut(Math.min(1, pPhaseT / 0.54));
      const p1 = slotPos(mv.fc, mv.fs);
      const p2 = slotPos(mv.tc, mv.ts);
      const x = p1.cx + (p2.cx - p1.cx) * k;
      const baseY = p1.by + (p2.by - p1.by) * k;
      const lift = Math.sin(k * Math.PI) * 86;
      const dir = p2.cx >= p1.cx ? 1 : -1;
      const rot = Math.sin(k * Math.PI) * dir * 0.15;

      // Ground shadow
      pCtx.fillStyle = `rgba(24, 44, 30, ${0.22 * (1 - lift / 160)})`;
      pCtx.beginPath();
      pCtx.ellipse(x, baseY - 2, 24 * (1 - lift / 260), 8, 0, 0, Math.PI * 2);
      pCtx.fill();

      drawSprite(pCtx, mv.k, x, baseY - lift, 134, 1.04, 1.06, rot, 1, 50);
    }

    // Sparkles & floating toasts
    for (let i = pParticles.length - 1; i >= 0; i--) {
      const s = pParticles[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.16; s.life -= s.decay;
      if (s.life <= 0) { pParticles.splice(i, 1); continue; }
      pCtx.save();
      pCtx.globalAlpha = s.life;
      pCtx.translate(s.x, s.y); pCtx.rotate(s.rot += 0.08);
      pCtx.fillStyle = s.col;
      pCtx.fillRect(-s.r / 2, -s.r / 2, s.r, s.r);
      pCtx.restore();
    }
    for (let i = pToasts.length - 1; i >= 0; i--) {
      const ts = pToasts[i];
      ts.y -= 0.9; ts.life -= 0.018;
      if (ts.life <= 0) { pToasts.splice(i, 1); continue; }
      pCtx.save();
      pCtx.globalAlpha = Math.min(1, ts.life * 1.4);
      rr(pCtx, ts.x - 76, ts.y - 20, 152, 40, 20);
      pCtx.fillStyle = '#1f8a52'; pCtx.fill();
      pCtx.fillStyle = '#fff'; pCtx.font = '900 18px "Segoe UI", sans-serif';
      pCtx.textAlign = 'center'; pCtx.textBaseline = 'middle';
      pCtx.fillText(ts.txt, ts.x, ts.y + 1);
      pCtx.restore();
    }

    drawToolbar(pCtx, PW);
  }

  // =========================================================================
  // ENGINE 2 (CH.02): SILKY 60FPS GIMMICK-BREAKING PHYSICS CANVAS
  // =========================================================================
  const gCanvas = document.getElementById('gimmick-canvas');
  const gCtx = gCanvas.getContext('2d');
  const gPills = document.querySelectorAll('.gimmick-pill');

  let gActive = 0, gT = 0;
  let gIceStage = 2, gBushOpen = false, gDuoStage = 0, gLockOpen = false;
  const gParticles = [];
  const gToasts = [];

  function gCellRect(i) {
    const col = i % 2, row = Math.floor(i / 2);
    return { x: 52 + col * 256, y: 274 + row * 318, w: 240, h: 292 };
  }

  function resetGimmickVisuals() {
    gIceStage = 2; gBushOpen = false; gDuoStage = 0; gLockOpen = false;
  }

  function selectGimmick(idx) {
    gActive = idx; gT = 0;
    resetGimmickVisuals();
    gPills.forEach((p, i) => p.classList.toggle('active', i === idx));
  }
  gPills.forEach((p, i) => p.addEventListener('click', () => selectGimmick(i)));

  function stepGimmickEngine(dt, nowSec) {
    const prevT = gT;
    gT += dt;

    // Trigger authentic physics events at exact timings!
    if (gActive === 0) {
      if (prevT < 0.75 && gT >= 0.75) {
        gIceStage = 1;
        const r = gCellRect(0);
        spawnSparkles(gParticles, r.x + r.w / 2, r.y + r.h / 2, 10, ['#b8e8ff', '#ffffff', '#6ac5fa']);
      }
      if (prevT < 1.55 && gT >= 1.55) {
        gIceStage = 0;
        const r = gCellRect(0);
        spawnSparkles(gParticles, r.x + r.w / 2, r.y + r.h / 2, 24, ['#c7eeff', '#ffffff', '#5cc2f7', '#89d6ff']);
        gToasts.push({ x: r.x + r.w / 2, y: r.y + 52, txt: '❄️ ICE SHATTERED!', col: '#1f82c4', life: 1 });
      }
    } else if (gActive === 1) {
      if (prevT < 1.1 && gT >= 1.1) {
        gBushOpen = true;
        const r = gCellRect(1);
        spawnSparkles(gParticles, r.x + 56, r.y + 165, 14, ['#58c962', '#2d8a3b', '#9be882']);
        spawnSparkles(gParticles, r.x + 184, r.y + 165, 14, ['#58c962', '#2d8a3b', '#9be882']);
        gToasts.push({ x: r.x + r.w / 2, y: r.y + 52, txt: '🌿 FRIENDS FOUND!', col: '#247d34', life: 1 });
      }
    } else if (gActive === 2) {
      if (prevT < 0.55 && gT >= 0.55) gDuoStage = 1;
      if (prevT < 1.35 && gT >= 1.35) {
        gDuoStage = 2;
        const r = gCellRect(2);
        spawnSparkles(gParticles, r.x + r.w / 2, r.y + 150, 20, ['#ff6392', '#ffa6c1', '#ffffff', '#ffd859']);
        gToasts.push({ x: r.x + r.w / 2, y: r.y + 52, txt: '💖 DUO MATCH!', col: '#d6336c', life: 1 });
      }
    } else if (gActive === 3) {
      if (prevT < 1.05 && gT >= 1.05) {
        gLockOpen = true;
        const r = gCellRect(3);
        spawnSparkles(gParticles, r.x + r.w / 2, r.y + r.h / 2, 20, ['#ffd859', '#ffad28', '#ffffff']);
        gToasts.push({ x: r.x + r.w / 2, y: r.y + 52, txt: '🔓 PEN UNLOCKED!', col: '#b87408', life: 1 });
      }
    }

    if (gT > 2.95) {
      selectGimmick((gActive + 1) % 4);
    }

    // Draw Lavender Papercraft Backdrop + HUD
    drawPapercraftBackdrop(gCtx, PW, PH, nowSec, {
      sky0: '#e2dcf7', sky1: '#f4f1fd', hill0: '#c7bce8', hill1: '#9d90cc', hill2: '#7a6da8'
    });
    drawHud(gCtx, PW, 'Lv. 24', '⏱ 05:00', '12/18', 1);

    rr(gCtx, 32, 246, 536, 668, 34);
    gCtx.fillStyle = 'rgba(196, 187, 232, 0.95)';
    gCtx.shadowColor = 'rgba(54,38,104,0.16)'; gCtx.shadowBlur = 24; gCtx.shadowOffsetY = 12;
    gCtx.fill();
    gCtx.shadowColor = 'transparent';

    // Draw 4 Showcase Pens
    for (let i = 0; i < 4; i++) {
      const r = gCellRect(i);
      const isSpot = (i === gActive);
      const shakeX = (isSpot && ((i === 0 && gT > 0.65 && gT < 0.85) || (i === 3 && gT > 0.7 && gT < 1.05)))
        ? Math.sin(gT * 60) * 6 : 0;

      gCtx.save();
      gCtx.translate(shakeX, 0);
      rr(gCtx, r.x, r.y, r.w, r.h, 26);
      const cg = gCtx.createLinearGradient(0, r.y, 0, r.y + r.h);
      cg.addColorStop(0, '#fffef9'); cg.addColorStop(1, '#f4ecd5');
      gCtx.fillStyle = cg; gCtx.fill();
      gCtx.lineWidth = isSpot ? 6 : 4;
      gCtx.strokeStyle = isSpot ? '#7c52d6' : '#d5cbe8';
      gCtx.stroke();

      const by = r.y + r.h - 52;

      if (i === 0) {
        // Cell 0: Frozen Ice
        const bounce = (gIceStage === 0 && gT < 2.0) ? springSquish(Math.min(1, (gT - 1.55) / 0.4)) : [1, 1];
        drawSprite(gCtx, 'PENGUIN', r.x + 54, by, 148, bounce[0], bounce[1]);
        drawSprite(gCtx, 'LION', r.x + 120, by, 148, bounce[0], bounce[1]);
        drawSprite(gCtx, 'ELEPH', r.x + 186, by, 148, bounce[0], bounce[1]);

        if (gIceStage > 0) {
          rr(gCtx, r.x + 6, r.y + 6, r.w - 12, r.h - 12, 22);
          gCtx.fillStyle = gIceStage === 2 ? 'rgba(130, 212, 255, 0.56)' : 'rgba(130, 212, 255, 0.34)';
          gCtx.fill();
          gCtx.strokeStyle = 'rgba(255,255,255,0.88)'; gCtx.lineWidth = 4; gCtx.stroke();
          // Shine & cracks
          gCtx.strokeStyle = 'rgba(255,255,255,0.85)'; gCtx.lineWidth = 5;
          gCtx.beginPath(); gCtx.moveTo(r.x + 30, r.y + 42); gCtx.lineTo(r.x + 86, r.y + 98); gCtx.stroke();
          if (gIceStage === 1) {
            gCtx.lineWidth = 4;
            gCtx.beginPath();
            gCtx.moveTo(r.x + 115, r.y + 20); gCtx.lineTo(r.x + 98, r.y + 110); gCtx.lineTo(r.x + 145, r.y + 185); gCtx.lineTo(r.x + 112, r.y + 250);
            gCtx.moveTo(r.x + 98, r.y + 110); gCtx.lineTo(r.x + 42, r.y + 150);
            gCtx.stroke();
          }
        }
        drawCellTag(gCtx, r.x + r.w / 2, r.y + r.h - 22, gIceStage > 0 ? `❄ ${gIceStage}` : '✓ CLEAR', '#1b74b8', '#7cc4f8');
      } else if (i === 1) {
        // Cell 1: Mystery Bushes
        const pop = (gBushOpen && gT < 1.55) ? springSquish(Math.min(1, (gT - 1.1) / 0.42)) : [1, 1];
        drawSprite(gCtx, 'FLAMINGO', r.x + 56, by, 148, pop[0], pop[1]);
        drawSprite(gCtx, 'TIGER', r.x + 120, by, 148);
        drawSprite(gCtx, 'PANDA', r.x + 184, by, 148, pop[0], pop[1]);

        if (!gBushOpen) {
          const wig = (gActive === 1 && gT > 0.5 && gT < 1.1) ? Math.sin(gT * 38) * 0.14 : 0;
          [r.x + 56, r.x + 184].forEach(bx => {
            gCtx.save();
            gCtx.translate(bx, by);
            gCtx.rotate(wig);
            rr(gCtx, -36, -138, 72, 136, 32);
            const bg = gCtx.createLinearGradient(0, -138, 0, 0);
            bg.addColorStop(0, '#5fd165'); bg.addColorStop(1, '#267d34');
            gCtx.fillStyle = bg; gCtx.fill();
            gCtx.strokeStyle = '#1b5c26'; gCtx.lineWidth = 4; gCtx.stroke();
            gCtx.fillStyle = '#fff'; gCtx.font = '900 44px "Segoe UI", sans-serif';
            gCtx.textAlign = 'center'; gCtx.textBaseline = 'middle';
            gCtx.fillText('?', 0, -68);
            gCtx.restore();
          });
        }
        drawCellTag(gCtx, r.x + r.w / 2, r.y + r.h - 22, gBushOpen ? '✓ FOUND' : '🌿 ? BUSH', '#247d34', '#72c77c');
      } else if (i === 2) {
        // Cell 2: Heart Duo Linked Leap!
        let pairDx = 0, pairDy = 0, pairAlpha = 1, sx = 1, sy = 1;
        if (gDuoStage === 1) {
          const k = easeInOut(Math.min(1, (gT - 0.55) / 0.72));
          pairDx = 24 * k;
          pairDy = -Math.sin(k * Math.PI) * 56;
        } else if (gDuoStage === 2) {
          const k = Math.min(1, (gT - 1.35) / 0.5);
          if (k < 0.45) { [sx, sy] = springSquish(k / 0.45); pairDx = 24; }
          else {
            const j = (k - 0.45) / 0.55;
            pairDx = 24; pairDy = -64 * j; pairAlpha = 1 - j;
          }
        }
        // Stationary 3rd Fox on right
        drawSprite(gCtx, 'FOX', r.x + 186, by + (gDuoStage === 2 ? pairDy : 0), 148, sx, sy, 0, gDuoStage === 2 ? pairAlpha : 1);
        // Linked Heart Duo Pair
        drawSprite(gCtx, 'FOX', r.x + 50 + pairDx, by + pairDy, 148, sx, sy, 0, pairAlpha);
        drawSprite(gCtx, 'FOX', r.x + 102 + pairDx, by + pairDy, 148, sx, sy, 0, pairAlpha);
        if (pairAlpha > 0.1) {
          gCtx.save();
          gCtx.globalAlpha = pairAlpha;
          const hx = r.x + 76 + pairDx, hy = by - 68 + pairDy;
          const pulse = 1 + Math.sin(nowSec * 8) * 0.08;
          gCtx.translate(hx, hy); gCtx.scale(pulse, pulse);
          gCtx.beginPath(); gCtx.arc(0, 0, 22, 0, Math.PI * 2);
          gCtx.fillStyle = '#ff5487'; gCtx.fill();
          gCtx.strokeStyle = '#fff'; gCtx.lineWidth = 4; gCtx.stroke();
          gCtx.fillStyle = '#fff'; gCtx.font = '900 22px "Segoe UI", sans-serif';
          gCtx.textAlign = 'center'; gCtx.textBaseline = 'middle';
          gCtx.fillText('♥', 0, 2);
          gCtx.restore();
        }
        drawCellTag(gCtx, r.x + r.w / 2, r.y + r.h - 22, gDuoStage === 2 ? '💖 MATCHED!' : '💖 HEART DUO', '#d6336c', '#ff9bb8');
      } else {
        // Cell 3: Coin Lock Gate
        const pop = (gLockOpen && gT < 1.5) ? springSquish(Math.min(1, (gT - 1.05) / 0.42)) : [1, 1];
        drawSprite(gCtx, 'LLAMA', r.x + 54, by, 148, pop[0], pop[1]);
        drawSprite(gCtx, 'RABBIT', r.x + 120, by, 148, pop[0], pop[1]);
        drawSprite(gCtx, 'CROC', r.x + 186, by, 148, pop[0], pop[1]);

        if (!gLockOpen) {
          rr(gCtx, r.x + 6, r.y + 6, r.w - 12, r.h - 12, 22);
          gCtx.fillStyle = 'rgba(34, 30, 48, 0.62)'; gCtx.fill();
          rr(gCtx, r.x + r.w / 2 - 36, r.y + r.h / 2 - 42, 72, 72, 22);
          gCtx.fillStyle = '#f5be22'; gCtx.fill();
          gCtx.strokeStyle = '#fff'; gCtx.lineWidth = 5; gCtx.stroke();
          gCtx.fillStyle = '#3d2404'; gCtx.font = '900 34px "Segoe UI", sans-serif';
          gCtx.textAlign = 'center'; gCtx.textBaseline = 'middle';
          gCtx.fillText('C', r.x + r.w / 2, r.y + r.h / 2 - 5);
        }
        drawCellTag(gCtx, r.x + r.w / 2, r.y + r.h - 22, gLockOpen ? '🔓 OPEN!' : '🔒 100 COINS', '#b87408', '#f2c96b');
      }
      gCtx.restore();
    }

    // Particles & Toasts
    for (let i = gParticles.length - 1; i >= 0; i--) {
      const s = gParticles[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.2; s.life -= s.decay;
      if (s.life <= 0) { gParticles.splice(i, 1); continue; }
      gCtx.save(); gCtx.globalAlpha = s.life;
      gCtx.translate(s.x, s.y); gCtx.rotate(s.rot += 0.12);
      gCtx.fillStyle = s.col; gCtx.fillRect(-s.r, -s.r * 0.65, s.r * 2, s.r * 1.3);
      gCtx.restore();
    }
    for (let i = gToasts.length - 1; i >= 0; i--) {
      const ts = gToasts[i];
      ts.y -= 0.9; ts.life -= 0.017;
      if (ts.life <= 0) { gToasts.splice(i, 1); continue; }
      gCtx.save(); gCtx.globalAlpha = Math.min(1, ts.life * 1.5);
      rr(gCtx, ts.x - 102, ts.y - 20, 204, 40, 20);
      gCtx.fillStyle = ts.col; gCtx.fill();
      gCtx.fillStyle = '#fff'; gCtx.font = '900 17px "Segoe UI", sans-serif';
      gCtx.textAlign = 'center'; gCtx.textBaseline = 'middle';
      gCtx.fillText(ts.txt, ts.x, ts.y + 1);
      gCtx.restore();
    }

    // Bottom status bar
    rr(gCtx, 32, 954, 536, 74, 24);
    gCtx.fillStyle = 'rgba(255,253,247,0.96)'; gCtx.fill();
    gCtx.fillStyle = '#52369c'; gCtx.font = '800 22px "Segoe UI", sans-serif';
    gCtx.textAlign = 'center'; gCtx.textBaseline = 'middle';
    gCtx.fillText(I18N[curLang].gStatus[gActive], PW / 2, 992);
  }

  function drawCellTag(ctx, cx, cy, txt, txtCol, bdCol) {
    rr(ctx, cx - 72, cy - 17, 144, 34, 17);
    ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.strokeStyle = bdCol; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = txtCol; ctx.font = '900 16px "Segoe UI", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(txt, cx, cy + 1);
  }

  // =========================================================================
  // ENGINE 3 (CH.05): REDESIGNED 60FPS DUAL-BOARD 1V1 SPEED BATTLE CANVAS
  // =========================================================================
  const bCanvas = document.getElementById('battle-canvas');
  const bCtx = bCanvas.getContext('2d');
  const youNumEl = document.getElementById('you-score-num');
  const rivalNumEl = document.getElementById('rival-score-num');
  const youBarEl = document.getElementById('you-bar-fill');
  const rivalBarEl = document.getElementById('rival-bar-fill');
  const youPctEl = document.getElementById('you-pct');
  const rivalPctEl = document.getElementById('rival-pct');

  const B_SEED = () => [
    ['LION', 'LION', null], ['FOX', 'LION', 'CROC'], ['FOX', 'FOX', null],
    ['CROC', 'CROC', null], ['LLAMA', 'LLAMA', null], ['PENGUIN', 'LLAMA', 'RABBIT'],
    ['PENGUIN', 'PENGUIN', null], ['RABBIT', 'RABBIT', null], ['CAT', 'CAT', 'CAT']
  ];
  const B_MOVES = [
    { fc: 1, fs: 1, tc: 0, ts: 2, k: 'LION' },
    { fc: 1, fs: 0, tc: 2, ts: 2, k: 'FOX' },
    { fc: 1, fs: 2, tc: 3, ts: 2, k: 'CROC' },
    { fc: 5, fs: 1, tc: 4, ts: 2, k: 'LLAMA' },
    { fc: 5, fs: 0, tc: 6, ts: 2, k: 'PENGUIN' },
    { fc: 5, fs: 2, tc: 7, ts: 2, k: 'RABBIT' },
  ];

  let bYouBoard, bRivalBoard, bYouStep, bRivalStep, bYouScore, bRivalScore, bYouT, bRivalT, bPhaseYou, bWinT;
  const bParticles = [];

  function syncBattleDashboard() {
    youNumEl.textContent = `${bYouScore} / 18`;
    rivalNumEl.textContent = `${bRivalScore} / 18`;
    const yp = Math.round((bYouScore / 18) * 100);
    const rp = Math.round((bRivalScore / 18) * 100);
    youBarEl.style.width = `${yp}%`;
    rivalBarEl.style.width = `${rp}%`;
    youPctEl.textContent = `${yp}%`;
    rivalPctEl.textContent = `${rp}%`;
  }

  function resetBattle() {
    bYouBoard = B_SEED();
    bRivalBoard = B_SEED();
    bYouStep = 0; bRivalStep = 0;
    bYouScore = 0; bRivalScore = 0;
    bYouT = 0; bRivalT = 0; bPhaseYou = 'wait'; bWinT = 0;
    syncBattleDashboard();
  }
  resetBattle();
  document.getElementById('battle-restart').addEventListener('click', resetBattle);

  function bPlayerCell(ci) {
    const col = ci % 3, row = Math.floor(ci / 3);
    return { x: 52 + col * 170, y: 462 + row * 212, w: 156, h: 196 };
  }
  function bPlayerSlot(ci, si) {
    const g = bPlayerCell(ci);
    return { cx: g.x + 30 + si * 48, by: g.y + g.h - 20 };
  }

  function stepBattleEngine(dt, nowSec) {
    if (bWinT > 0) {
      bWinT += dt;
      if (bWinT > 2.4) resetBattle();
    } else {
      // Advance Player (faster!)
      bYouT += dt;
      const ymv = B_MOVES[bYouStep];
      if (ymv) {
        if (bPhaseYou === 'wait' && bYouT > 0.35) { bPhaseYou = 'fly'; bYouT = 0; }
        else if (bPhaseYou === 'fly' && bYouT > 0.44) {
          bYouBoard[ymv.fc][ymv.fs] = null;
          bYouBoard[ymv.tc][ymv.ts] = ymv.k;
          bPhaseYou = 'clear'; bYouT = 0;
          const g = bPlayerCell(ymv.tc);
          spawnSparkles(bParticles, g.x + g.w / 2, g.y + g.h / 2, 16, ['#38d37d', '#ffd859', '#ffffff']);
          bYouScore = Math.min(18, bYouScore + 3);
          syncBattleDashboard();
        } else if (bPhaseYou === 'clear' && bYouT > 0.38) {
          bYouBoard[ymv.tc] = [null, null, null];
          bYouStep++; bPhaseYou = 'wait'; bYouT = 0;
          if (bYouStep >= B_MOVES.length) {
            bYouBoard[8] = [null, null, null];
            bYouScore = 18; syncBattleDashboard();
            bWinT = 0.01;
            spawnSparkles(bParticles, PW / 2, 540, 36, ['#ffd859', '#38d37d', '#ff6b6b', '#64b5f6']);
          }
        }
      }
      // Advance Rival (slightly slower so You win cleanly!)
      bRivalT += dt;
      if (bRivalT > 1.52 && bRivalStep < B_MOVES.length - 1) {
        bRivalT = 0;
        const rmv = B_MOVES[bRivalStep++];
        bRivalBoard[rmv.fc][rmv.fs] = null;
        bRivalBoard[rmv.tc] = [null, null, null];
        bRivalScore = Math.min(15, bRivalScore + 3);
        syncBattleDashboard();
      }
    }

    // Draw crisp blue-slate battle arena backdrop
    drawPapercraftBackdrop(bCtx, PW, PH, nowSec, {
      sky0: '#d7e6f0', sky1: '#eef5fa', hill0: '#b8cedd', hill1: '#8baac0', hill2: '#6b8da6'
    });

    // Top live split scoreboard HUD (matches real in-game battle!)
    rr(bCtx, 24, 30, 460, 62, 31);
    bCtx.fillStyle = '#fffdf8'; bCtx.fill();
    rr(bCtx, 32, 38, 220, 46, 23);
    bCtx.fillStyle = '#2e9e60'; bCtx.fill();
    rr(bCtx, 256, 38, 220, 46, 23);
    bCtx.fillStyle = '#df5a3d'; bCtx.fill();
    bCtx.fillStyle = '#fff'; bCtx.font = '800 19px "Segoe UI", sans-serif';
    bCtx.textAlign = 'center'; bCtx.textBaseline = 'middle';
    bCtx.fillText(`You  ${bYouScore}`, 142, 62);
    bCtx.fillText(`${bRivalScore}  PaperBoat`, 366, 62);
    rr(bCtx, 496, 36, 82, 50, 25);
    bCtx.fillStyle = '#252d2a'; bCtx.fill();
    bCtx.fillStyle = '#fff'; bCtx.font = '800 18px "Segoe UI", sans-serif';
    bCtx.fillText('01:48', 537, 62);

    // UPPER RIVAL MINI-BOARD (Real-Time Opponent Overview!)
    rr(bCtx, 32, 114, 536, 302, 26);
    bCtx.fillStyle = 'rgba(232, 242, 250, 0.94)'; bCtx.fill();
    bCtx.strokeStyle = 'rgba(130, 165, 192, 0.45)'; bCtx.lineWidth = 3; bCtx.stroke();
    bCtx.fillStyle = '#486276'; bCtx.font = '800 18px "Segoe UI", sans-serif';
    bCtx.textAlign = 'left'; bCtx.fillText('PaperBoat (Live Rival)', 52, 144);
    bCtx.textAlign = 'right'; bCtx.fillText(`${bRivalScore}/18`, 546, 144);

    for (let ci = 0; ci < 9; ci++) {
      const col = ci % 3, row = Math.floor(ci / 3);
      const rx = 50 + col * 172, ry = 166 + row * 78, rw = 156, rh = 66;
      rr(bCtx, rx, ry, rw, rh, 14);
      bCtx.fillStyle = '#fffdf5'; bCtx.fill();
      bCtx.strokeStyle = '#d7cdb4'; bCtx.lineWidth = 2.5; bCtx.stroke();
      for (let si = 0; si < 3; si++) {
        const ani = bRivalBoard[ci][si];
        if (ani) drawSprite(bCtx, ani, rx + 30 + si * 48, ry + rh - 8, 46, 1, 1, 0, 1, 38);
      }
    }

    // LOWER PLAYER MAIN BOARD (Same Identical Starting Layout!)
    rr(bCtx, 32, 438, 536, 686, 32);
    bCtx.fillStyle = 'rgba(194, 214, 230, 0.94)'; bCtx.fill();
    const ymv = B_MOVES[bYouStep];

    for (let ci = 0; ci < 9; ci++) {
      const g = bPlayerCell(ci);
      const isFlash = (bPhaseYou === 'clear' && ymv && ymv.tc === ci);
      rr(bCtx, g.x, g.y, g.w, g.h, 22);
      bCtx.fillStyle = '#fffdf7'; bCtx.fill();
      bCtx.strokeStyle = isFlash ? '#27b867' : '#d8cea9';
      bCtx.lineWidth = isFlash ? 6 : 4; bCtx.stroke();

      for (let si = 0; si < 3; si++) {
        const ani = bYouBoard[ci][si];
        if (!ani) continue;
        if (bPhaseYou === 'fly' && ymv && ci === ymv.fc && si === ymv.fs) continue;
        const pos = bPlayerSlot(ci, si);
        let sx = 1, sy = 1, alpha = 1, dy = 0;
        if (isFlash) {
          const k = Math.min(1, bYouT / 0.38);
          if (k < 0.5) { [sx, sy] = springSquish(k / 0.5); }
          else { const j = (k - 0.5) / 0.5; dy = -56 * j; alpha = 1 - j; }
        }
        drawSprite(bCtx, ani, pos.cx, pos.by + dy, 120, sx, sy, 0, alpha, 46);
      }
    }

    if (bPhaseYou === 'fly' && ymv) {
      const k = easeInOut(Math.min(1, bYouT / 0.44));
      const p1 = bPlayerSlot(ymv.fc, ymv.fs);
      const p2 = bPlayerSlot(ymv.tc, ymv.ts);
      const x = p1.cx + (p2.cx - p1.cx) * k;
      const y = p1.by + (p2.by - p1.by) * k - Math.sin(k * Math.PI) * 76;
      drawSprite(bCtx, ymv.k, x, y, 124, 1.04, 1.06, Math.sin(k * Math.PI) * 0.14, 1, 48);
    }

    // Particles
    for (let i = bParticles.length - 1; i >= 0; i--) {
      const s = bParticles[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.18; s.life -= s.decay;
      if (s.life <= 0) { bParticles.splice(i, 1); continue; }
      bCtx.save(); bCtx.globalAlpha = s.life;
      bCtx.translate(s.x, s.y); bCtx.rotate(s.rot += 0.1);
      bCtx.fillStyle = s.col; bCtx.fillRect(-s.r / 2, -s.r / 2, s.r, s.r);
      bCtx.restore();
    }

    // Victory Ribbon!
    if (bWinT > 0) {
      rr(bCtx, 110, 520, 380, 110, 32);
      bCtx.fillStyle = 'rgba(22, 42, 31, 0.92)'; bCtx.fill();
      bCtx.strokeStyle = '#ffd859'; bCtx.lineWidth = 6; bCtx.stroke();
      bCtx.fillStyle = '#ffd859'; bCtx.font = '900 40px "Segoe UI", sans-serif';
      bCtx.textAlign = 'center'; bCtx.textBaseline = 'middle';
      bCtx.fillText('🏆 VICTORY!', PW / 2, 576);
    }
  }

  // Unified 60fps loop (runs only visible/active canvases smoothly!)
  let lastTs = performance.now();
  function mainLoop(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const sec = ts / 1000;
    if (!reducedMotion) {
      stepPuzzleEngine(dt, sec);
      stepGimmickEngine(dt, sec);
      stepBattleEngine(dt, sec);
      requestAnimationFrame(mainLoop);
    }
  }
  // Render initial clean frame immediately even if reducedMotion is on!
  stepPuzzleEngine(0.016, 0);
  stepGimmickEngine(0.016, 0);
  stepBattleEngine(0.016, 0);
  if (!reducedMotion) requestAnimationFrame(mainLoop);

  // =========================================================================
  // PROLOGUE: SQUISHABLE PETS (ONLY ON TAP/HOVER)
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
      setTimeout(() => pop.remove(), 700);
    });
  });

  // =========================================================================
  // CHAPTER 03: ROCK-STEADY LIVE GODOT ENGLISH VILLAGE SWITCHER
  // =========================================================================
  let activeVillageStage = 3; // Default to Lv.80 Full Living Animated Village!
  const vImgs = document.querySelectorAll('.village-stack img.v-bg');
  const vTabs = document.querySelectorAll('.stage-tab');
  const vBar = document.getElementById('growth-bar-fill');
  const vCap = document.getElementById('stage-caption');
  const fwBadge = document.getElementById('firework-badge');

  function updateVillageUI(idx) {
    activeVillageStage = idx;
    vImgs.forEach((im, i) => im.classList.toggle('active', i === idx));
    vTabs.forEach((tb, i) => tb.classList.toggle('active', i === idx));
    vBar.style.width = `${(idx + 1) * 25}%`;
    vCap.textContent = I18N[curLang].vTabs[idx].cap;
    fwBadge.classList.toggle('show', idx === 2);
  }
  vTabs.forEach((tab, i) => tab.addEventListener('click', () => updateVillageUI(i)));

  // =========================================================================
  // CHAPTER 04: REAL HORIZONTAL DRAG-AND-ROLL PARCHMENT SCROLL DEX
  // =========================================================================
  const dexSprites = [SPR_URLS.CAT, SPR_URLS.ELEPH, SPR_URLS.FOX, SPR_URLS.PANDA, SPR_URLS.LION];
  const tierColors = ['#2fa866', '#3494f5', '#964ceb', '#eb4656', '#e6a510'];
  const tierGlows  = ['rgba(47,168,102,0.3)', 'rgba(52,148,245,0.3)', 'rgba(150,76,235,0.3)', 'rgba(235,70,86,0.34)', 'rgba(242,184,36,0.44)'];
  const scrollWindow = document.getElementById('scroll-window');
  const scrollTrack = document.getElementById('scroll-track');
  const leftRoll = document.getElementById('left-roll');
  const rightRoll = document.getElementById('right-roll');
  const caps = ['cap-lt', 'cap-lb', 'cap-rt', 'cap-rb'].map(id => document.getElementById(id));
  const dexCards = document.querySelectorAll('.rare-card');

  let activeDexIndex = 0, scrollHasInteracted = false, peekDone = false;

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
    const p = Math.max(0, Math.min(4, progressFloat)) / 4;
    leftRoll.style.width = `${Math.round(18 + p * 34)}px`;
    rightRoll.style.width = `${Math.round(52 - p * 34)}px`;
    const deg = p * 540 + extraAngle;
    caps.forEach(svg => { if (svg) svg.style.transform = `rotate(${deg}deg)`; });
  }

  function goToDexPage(idx, userAction = false) {
    if (userAction) scrollHasInteracted = true;
    activeDexIndex = Math.max(0, Math.min(4, idx));
    scrollTrack.classList.remove('dragging');
    scrollTrack.style.transform = `translateX(-${activeDexIndex * 100}%)`;
    dexCards.forEach((c, i) => c.classList.toggle('active', i === activeDexIndex));
    updateRollers(activeDexIndex);
  }

  let dragStartX = 0, dragDeltaX = 0, isDragging = false;
  scrollWindow.addEventListener('pointerdown', (e) => {
    isDragging = true; scrollHasInteracted = true;
    dragStartX = e.clientX; dragDeltaX = 0;
    scrollTrack.classList.add('dragging');
    scrollWindow.setPointerCapture(e.pointerId);
  });
  scrollWindow.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    dragDeltaX = e.clientX - dragStartX;
    const w = Math.max(200, scrollWindow.clientWidth);
    const clamped = Math.max(-0.2, Math.min(4.2, activeDexIndex - (dragDeltaX / w)));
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
  // LANGUAGE & SCROLL CHAPTER TRACKING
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
    updateVillageUI(activeVillageStage);
    buildScrollPages();
    goToDexPage(activeDexIndex, false);
  }

  const chapters = Array.from(document.querySelectorAll('.story-chapter'));
  const dots = Array.from(document.querySelectorAll('.chapter-dot'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-sec]'));
  const progressFill = document.getElementById('progress-fill');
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
    if (secEl.id === 'ch4' && !peekDone && !reducedMotion) {
      peekDone = true;
      setTimeout(() => {
        if (scrollHasInteracted || isDragging) return;
        scrollTrack.style.transform = `translateX(-${activeDexIndex * 100 + 14}%)`;
        updateRollers(activeDexIndex + 0.14, 36);
        setTimeout(() => {
          if (!scrollHasInteracted && !isDragging) goToDexPage(activeDexIndex, false);
        }, 620);
      }, 1500);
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
    progressFill.style.width = `${Math.min(100, Math.max(0, (window.scrollY / max) * 100))}%`;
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
