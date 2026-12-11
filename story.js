(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================================
  // MULTILINGUAL STORY DICTIONARY (KO / EN / JA)
  // =========================================================================
  const I18N = {
    ko: {
      subtitle: '동물구조대',
      nav1: '구조 퍼즐', nav2: '특수 기믹', nav3: '성장 마을', nav4: '희귀 도감', nav5: '실시간 배틀', navSupport: '고객지원', navCta: '무료 다운로드',
      rail0: '프롤로그', rail1: '01 구조', rail2: '02 기믹', rail3: '03 마을', rail4: '04 도감', rail5: '05 배틀', rail6: '다운로드',
      proKicker: '📖 스크롤하면 펼쳐지는 16비트 숲속 구조 이야기',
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
      ch2Lead: '단순한 3매치를 넘어 매 스테이지마다 새로운 기믹이 등장합니다. 처음 만나는 기믹은 친절한 튜토리얼과 함께 자연스럽게 배울 수 있어요.',
      g1t: '얼음 칸', g1d: '주변 동물을 구조해 차가운 얼음을 깨뜨리세요.',
      g2t: '물음표 수풀', g2d: '풀숲 속에 어떤 동물이 숨어있을지 확인해 보세요.',
      g3t: '하트 단짝', g3d: '꼭 붙어 다니는 단짝 친구들은 함께 이동해요.',
      g4t: '시간·코인 자물쇠', g4d: '목표를 달성하거나 코인으로 잠긴 칸을 열어보세요.',
      ch3Kicker: 'CHAPTER 03 · 80스테이지 성장 마을',
      ch3Title: '작은 도토리 새싹이<br><em>살아있는 숲속 마을로!</em>',
      ch3Lead: '처음엔 아기 새싹 하나뿐이던 숲이 스테이지를 깰수록 도토리 집과 그루터기 집으로 쑥쑥 자라납니다. 51·75스테이지에서는 화려한 불꽃놀이와 함께 새 다리가 열려요!',
      vTabs: [
        { lv: 'Lv. 1', name: '아기 새싹', cap: '🌱 아기 도토리 새싹 하나에서 평화로운 이야기가 시작돼요.' },
        { lv: 'Lv. 16', name: '자라는 집', cap: '🌰 스테이지를 깰수록 도토리 집이 쑥쑥 자라나 문이 생겨요.' },
        { lv: 'Lv. 51', name: '다리 개통 🎆', cap: '🎆 화려한 불꽃놀이와 함께 강 건너 동쪽 다리가 열려요!' },
        { lv: 'Lv. 80', name: '완성된 마을', cap: '🏡 물레방아, 모닥불, 텃밭, 벚꽃나무까지 꽉 찬 숲속 동물 마을!' }
      ],
      fwBadge: '🎆 다리 개통 불꽃놀이!',
      ch4Kicker: 'CHAPTER 04 · 양피지 두루마리 희귀 도감',
      ch4Title: '두루마리를 펼치면<br><em>5등급 희귀 친구들이 반짝!</em>',
      ch4Lead: '손가락으로 양피지 두루마리를 직접 펼치고 감으며 39종 동물의 숨겨진 이야기를 읽어보세요. 탐험 중 은은한 오라를 품은 레어~전설 등급 친구들을 수집할 수 있어요.',
      tiers: ['레어', '유니크', '에픽', '신화', '전설'],
      dexEntries: [
        { no: 'No.02', name: '길쭉냥 로건', tier: 0, color: '#2fa866', bio: '늘 누워 있지만 이상한 상상을 많이 하는 철학자 고양이예요. 가끔 엉뚱한 질문을 던져 모두를 당황시키지만, 구조 실력만큼은 최고랍니다.' },
        { no: 'No.09', name: '코끼리 덤보', tier: 1, color: '#3494f5', bio: '커다란 귀를 펄럭이며 친구들을 번쩍 들어 구조 트럭에 태워주는 든든한 힘장사! 푸른빛 유니크 오라가 은은하게 감돌아요.' },
        { no: 'No.15', name: '여우 스텔라', tier: 2, color: '#964ceb', bio: '별빛 무늬 망토를 두른 숲속 길잡이 여우예요. 물음표 수풀 속에 숨어 있는 친구들의 위치를 기가 막히게 찾아낸답니다.' },
        { no: 'No.21', name: '레서판다 모찌', tier: 3, color: '#eb4656', bio: '놀라면 두 팔을 번쩍 드는 숲속 인기스타! 붉은빛 신화 등급으로 만나면 마을 전체가 들썩일 정도로 희귀한 친구예요.' },
        { no: 'No.05', name: '전설 사자 레온', tier: 4, color: '#e6a510', bio: '황금빛 갈기가 찬란하게 빛나는 숲속의 수호자! 극히 낮은 확률로 등장하는 전설 등급을 도감에 등록하면 엄청난 행운이 찾아와요.' }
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
    en: {
      subtitle: 'Help! Animal Rescue',
      nav1: 'Rescue Puzzle', nav2: 'Gimmicks', nav3: 'Village', nav4: 'Rare Dex', nav5: '1v1 Battle', navSupport: 'Support', navCta: 'Free Download',
      rail0: 'Prologue', rail1: '01 Rescue', rail2: '02 Gimmicks', rail3: '03 Village', rail4: '04 Dex', rail5: '05 Battle', rail6: 'Download',
      proKicker: '📖 Scroll to unfold a 16-bit woodland rescue tale',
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
      ch2Lead: 'Every stage introduces fresh tactical twists — from cracking ice and mystery bushes to inseparable heart duos and timed locks, each taught with friendly bite-sized tutorials.',
      g1t: 'Frozen Ice', g1d: 'Rescue nearby animals to shatter thick frosty ice.',
      g2t: 'Mystery Bushes', g2d: 'Peek inside leafy bushes to reveal hidden friends.',
      g3t: 'Heart Duos', g3d: 'Best buddies linked by a heart always move together.',
      g4t: 'Timed & Coin Locks', g4d: 'Beat the timer or unlock gates to open extra space.',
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
      ch4Title: 'Unfurl your scroll,<br><em>collect 5 glowing tiers!</em>',
      ch4Lead: 'Unroll a pixel-art parchment scroll by hand to meet 39 quirky residents. Spot shimmering Rare, Unique, Epic, Mythic, and Legend variants during your adventures!',
      tiers: ['Rare', 'Unique', 'Epic', 'Mythic', 'Legend'],
      dexEntries: [
        { no: 'No.02', name: 'Logan the Long Cat', tier: 0, color: '#2fa866', bio: 'Always lying down, yet constantly drifting into deep philosophical daydreams. Asks weird questions, but always lands on his feet.' },
        { no: 'No.09', name: 'Dumbo the Elephant', tier: 1, color: '#3494f5', bio: 'A gentle giant who lifts his friends straight onto the rescue truck. Shimmers with a cool sapphire Unique aura.' },
        { no: 'No.15', name: 'Stella the Star Fox', tier: 2, color: '#964ceb', bio: 'Wrapped in a starry twilight coat, Stella knows every secret trail and mystery bush in the forest.' },
        { no: 'No.21', name: 'Mochi the Red Panda', tier: 3, color: '#eb4656', bio: 'Throws both paws up whenever surprised! Spotting this radiant crimson Mythic friend is a rare woodland celebration.' },
        { no: 'No.05', name: 'Legend Leon', tier: 4, color: '#e6a510', bio: 'Crowned with a golden sunlit mane. Discovering this ultra-rare Legend variant lights up your parchment scroll in pure gold.' }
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
    ja: {
      subtitle: 'どうぶつレスキュー',
      nav1: 'パズル', nav2: '特殊ギミック', nav3: '育つ森の村', nav4: 'レア図鑑', nav5: '1対1バトル', navSupport: 'サポート', navCta: '無料ダウンロード',
      rail0: 'プロローグ', rail1: '01 レスキュー', rail2: '02 ギミック', rail3: '03 森の村', rail4: '04 図鑑', rail5: '05 バトル', rail6: 'ダウンロード',
      proKicker: '📖 スクロールで広がる16ビット森のレスキュー物語',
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
      ch4Title: '巻物を広げれば<br><em>5段階のレア仲間が輝く！</em>',
      ch4Lead: '指で巻物をくるくる広げて39種類の動物プロフィールを楽しもう。冒険中に淡く光るレア〜伝説ランクの特別な仲間に出会えます！',
      tiers: ['レア', 'ユニーク', 'エピック', '神話', '伝説'],
      dexEntries: [
        { no: 'No.02', name: 'ながねこ ローガン', tier: 0, color: '#2fa866', bio: 'いつも寝そべって不思議な想像をしている哲学者タイプ。ときどき突拍子もない質問でみんなを驚かせます。' },
        { no: 'No.09', name: 'ゾウ ジャンボ', tier: 1, color: '#3494f5', bio: '大きな耳をパタパタさせながら仲間をトラックへ運ぶ頼もしい力持ち。青いユニークオーラが輝きます。' },
        { no: 'No.15', name: 'キツネ ステラ', tier: 2, color: '#964ceb', bio: '星空模様の毛並みが自慢の案内人。茂みに隠れた仲間を見つけるのが大得意です。' },
        { no: 'No.21', name: 'レッサーパンダ モチ', tier: 3, color: '#eb4656', bio: '驚くと両手をバンザイする森の人気者！赤い神話ランクに出会えたら超ラッキー。' },
        { no: 'No.05', name: '伝説ライオン レオン', tier: 4, color: '#e6a510', bio: '黄金のたてがみがまぶしい森の守護者。めったに出会えない伝説ランクを図鑑に刻もう！' }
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

  // Always default to English unless ?lang=ko|ja is explicitly requested
  let curLang = 'en';
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang && I18N[urlLang]) {
    curLang = urlLang;
  }

  let activeVillageStage = 0;
  let activeDexIndex = 4; // Start on Legend Lion!
  const dexSprites = [
    './assets/zoopuzzle/long-cat.png',
    './assets/zoopuzzle/elephant.png',
    './assets/zoopuzzle/fox.png',
    './assets/zoopuzzle/red-panda.png',
    './assets/zoopuzzle/lion.png',
  ];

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
      card.querySelector('strong').textContent = e.name.split(' ').pop();
    });
    updateVillageUI(activeVillageStage, false);
    updateDexUI(activeDexIndex);
  }

  // =========================================================================
  // INTERACTIVE WIDGET 1: SQUISHABLE MEADOW PETS
  // =========================================================================
  document.querySelectorAll('.squish-pet').forEach(pet => {
    const triggerSquish = () => {
      pet.classList.remove('squishing');
      void pet.offsetWidth;
      pet.classList.add('squishing');
      setTimeout(() => pet.classList.remove('squishing'), 260);
      const pop = document.createElement('span');
      pop.className = 'pop-heart';
      pop.textContent = ['💛', '✨', '🐾', '💚'][Math.floor(Math.random() * 4)];
      pet.appendChild(pop);
      setTimeout(() => pop.remove(), 780);
    };
    pet.addEventListener('click', triggerSquish);
  });

  // =========================================================================
  // INTERACTIVE WIDGET 2: CHAPTER 1 LIVE 3-MATCH RESCUE PEN
  // =========================================================================
  let penCount = 0;
  let penAutoStarted = false;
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
    img.src = './assets/zoopuzzle/lion.png';
    img.alt = 'Lion';
    img.className = 'pixel';
    slot.appendChild(img);
    slot.classList.add('filled');
    if (btnIdx !== undefined && trayBtns[btnIdx]) trayBtns[btnIdx].disabled = true;
    penCount++;
    if (penCount === 3) {
      setTimeout(() => {
        rescueBanner.classList.add('show');
        burstFireworks(0.32, 0.52, 18);
      }, 420);
    }
  }
  trayBtns.forEach((btn, idx) => btn.addEventListener('click', () => addLionToPen(idx)));
  document.getElementById('demo-replay').addEventListener('click', () => {
    resetPen();
    setTimeout(() => addLionToPen(0), 220);
    setTimeout(() => addLionToPen(1), 620);
    setTimeout(() => addLionToPen(2), 1020);
  });

  // =========================================================================
  // INTERACTIVE WIDGET 3: CHAPTER 2 GIMMICK PILLS
  // =========================================================================
  document.querySelectorAll('.gimmick-pill').forEach(p => {
    p.addEventListener('click', () => {
      document.querySelectorAll('.gimmick-pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
    });
  });

  // =========================================================================
  // INTERACTIVE WIDGET 4: CHAPTER 3 VILLAGE GROWTH + FIREWORKS
  // =========================================================================
  const vImgs = document.querySelectorAll('.village-stack img');
  const vTabs = document.querySelectorAll('.stage-tab');
  const vBar = document.getElementById('growth-bar-fill');
  const vCap = document.getElementById('stage-caption');
  const fwBadge = document.getElementById('firework-badge');

  function updateVillageUI(idx, fire) {
    activeVillageStage = idx;
    vImgs.forEach((im, i) => im.classList.toggle('active', i === idx));
    vTabs.forEach((tb, i) => tb.classList.toggle('active', i === idx));
    vBar.style.width = `${(idx + 1) * 25}%`;
    vCap.textContent = I18N[curLang].vTabs[idx].cap;
    fwBadge.classList.toggle('show', idx === 2);
    if (fire && idx === 2) {
      burstFireworks(0.72, 0.36, 36);
      setTimeout(() => burstFireworks(0.62, 0.28, 30), 320);
    }
  }
  vTabs.forEach((tab, i) => tab.addEventListener('click', () => updateVillageUI(i, true)));

  // =========================================================================
  // INTERACTIVE WIDGET 5: CHAPTER 4 PARCHMENT SCROLL RARE DEX
  // =========================================================================
  const dexCards = document.querySelectorAll('.rare-card');
  function updateDexUI(idx) {
    activeDexIndex = idx;
    const t = I18N[curLang];
    const entry = t.dexEntries[idx];
    dexCards.forEach((c, i) => c.classList.toggle('active', i === idx));
    document.getElementById('scroll-sprite').src = dexSprites[idx];
    document.getElementById('scroll-no').textContent = entry.no;
    const badge = document.getElementById('scroll-tier-badge');
    badge.textContent = t.tiers[entry.tier];
    badge.style.background = entry.color;
    document.getElementById('scroll-name').textContent = entry.name;
    document.getElementById('scroll-bio-text').textContent = entry.bio;
  }
  dexCards.forEach((card, i) => card.addEventListener('click', () => updateDexUI(i)));

  // =========================================================================
  // SCROLL ENGINE: THEME SHIFT, PARALLAX, REVEAL & AUTO CHAPTER TRIGGERS
  // =========================================================================
  const chapters = Array.from(document.querySelectorAll('.story-chapter'));
  const dots = Array.from(document.querySelectorAll('.chapter-dot'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-sec]'));
  const progressFill = document.getElementById('progress-fill');
  const polL = document.querySelector('.pol-left');
  const polR = document.querySelector('.pol-right');
  const scrollStage = document.getElementById('scroll-stage');
  const raceWidget = document.getElementById('race-widget');
  let activeTheme = 'prologue';
  let villageAutoPlayed = false;

  const revObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in-view');
      }
    });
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
    if (secEl.id === 'ch1' && !penAutoStarted) {
      penAutoStarted = true;
      setTimeout(() => addLionToPen(0), 220);
      setTimeout(() => addLionToPen(1), 620);
      setTimeout(() => addLionToPen(2), 1020);
    }
    if (secEl.id === 'ch3' && !villageAutoPlayed) {
      villageAutoPlayed = true;
      setTimeout(() => updateVillageUI(1, false), 700);
      setTimeout(() => updateVillageUI(2, true), 1600);
      setTimeout(() => updateVillageUI(3, false), 3000);
    }
    if (secEl.id === 'ch4') {
      scrollStage.classList.add('unfurled');
    }
    if (secEl.id === 'ch5') {
      raceWidget.classList.add('racing');
    }
  }

  const chObs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) activateChapter(en.target);
    });
  }, { threshold: 0.36 });
  chapters.forEach(c => chObs.observe(c));

  // =========================================================================
  // AMBIENT CANVAS: SEEDS, STARDUST, FIREWORKS & EPILOGUE FIREFLIES
  // =========================================================================
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let cw = 0, ch = 0;
  function resizeCanvas() {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const motes = Array.from({ length: 30 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 2 + Math.random() * 3.5,
    vx: (Math.random() - 0.5) * 0.45,
    vy: -0.25 - Math.random() * 0.5,
    phase: Math.random() * Math.PI * 2,
  }));
  const sparks = [];

  function burstFireworks(nx, ny, count) {
    if (reducedMotion) return;
    const cx = cw * nx, cy = ch * ny;
    const palette = ['#ffd859', '#ff6b6b', '#52e39a', '#64b5f6', '#d88aff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const spd = 2.2 + Math.random() * 4.8;
      sparks.push({
        x: cx, y: cy,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        life: 1.0, decay: 0.015 + Math.random() * 0.015,
        color: palette[i % palette.length], r: 2.5 + Math.random() * 3
      });
    }
  }

  function tickCanvas() {
    ctx.clearRect(0, 0, cw, ch);
    const isNight = activeTheme === 'epilogue';
    const isGold = activeTheme === 'ch4';

    for (const m of motes) {
      m.x += m.vx + Math.sin(m.phase) * 0.25;
      m.y += m.vy;
      m.phase += 0.02;
      if (m.y < -12) { m.y = ch + 12; m.x = Math.random() * cw; }
      if (m.x < -12) m.x = cw + 12;
      if (m.x > cw + 12) m.x = -12;

      const alpha = 0.34;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = isGold
        ? `rgba(232, 168, 24, ${alpha})`
        : `rgba(255, 255, 255, ${alpha * 1.5})`;
      ctx.fill();
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy;
      s.vy += 0.08;
      s.vx *= 0.985;
      s.life -= s.decay;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = s.life;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!reducedMotion) requestAnimationFrame(tickCanvas);
  }
  if (!reducedMotion) requestAnimationFrame(tickCanvas);

  // Bind Language Switcher & Init
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
  applyLang(curLang);

  window.addEventListener('scroll', () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    progressFill.style.width = `${pct}%`;
    if (!reducedMotion && polL && polR && window.scrollY < 900) {
      const y = window.scrollY;
      polL.style.transform = `translateY(${y * -0.09}px) rotate(${-8 - y * 0.008}deg)`;
      polR.style.transform = `translateY(${y * -0.14}px) rotate(${7 + y * 0.008}deg)`;
    }
  }, { passive: true });

  // Immediately sync initial hash target AFTER canvas & lang init (zero TDZ / blank screen!)
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, target.offsetTop);
      activateChapter(target);
      if (target.id === 'ch3') updateVillageUI(2, true);
      if (target.id === 'ch1') { penAutoStarted = true; resetPen(); addLionToPen(0); addLionToPen(1); addLionToPen(2); }
      requestAnimationFrame(() => { document.documentElement.style.scrollBehavior = ''; });
    }
  }
})();
