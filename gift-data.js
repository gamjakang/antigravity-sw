/**
 * Gift Recommendation Database (선물 추천 데이터베이스)
 */

const PURPOSES = [
  { id: 'birthday', label: '생일', icon: '🎂', desc: '특별한 날을 축하하며' },
  { id: 'anniversary', label: '기념일', icon: '💖', desc: '소중한 연인 또는 부부의 날' },
  { id: 'housewarming', label: '집들이/결혼', icon: '🏡', desc: '새로운 시작을 축하하며' },
  { id: 'graduation', label: '졸업/입학/취업', icon: '🎓', desc: '새로운 도전을 응원하며' },
  { id: 'light', label: '가벼운 선물', icon: '🎁', desc: '부담 없는 감사와 응원' }
];

const AGES = [
  { id: 'teens', label: '10대 이하', icon: '🎒', desc: '학생들을 위한 귀엽고 실용적인 아이템' },
  { id: '20s', label: '20대', icon: '⚡', desc: '트렌디하고 감성적인 아이템' },
  { id: '30s', label: '30대', icon: '💼', desc: '세련되고 삶의 질을 높여주는 아이템' },
  { id: '40s+', label: '40대 이상', icon: '☕', desc: '고급스럽고 건강 및 휴식에 도움이 되는 아이템' }
];

const GENDERS = [
  { id: 'female', label: '여성', icon: '👩' },
  { id: 'male', label: '남성', icon: '👨' },
  { id: 'unisex', label: '성별 무관', icon: '👥' }
];

const PRICES = [
  { id: 'under_10k', label: '1만 원 이하', min: 0, max: 10000, desc: '소소하지만 확실한 선물' },
  { id: '10k_30k', label: '1만 원 ~ 3만 원', min: 10000, max: 30000, desc: '서로 부담 없는 적당한 가격' },
  { id: '30k_50k', label: '3만 원 ~ 5만 원', min: 30000, max: 50000, desc: '격식을 차린 알찬 구성' },
  { id: '50k_100k', label: '5만 원 ~ 10만 원', min: 50000, max: 100000, desc: '특별하고 정성 가득한 선물' },
  { id: 'over_100k', label: '10만 원 이상', min: 100000, max: 9999999, desc: '소중한 사람을 위한 프리미엄 선물' }
];

const FEATURES = [
  { id: 'practical', label: '실용성', icon: '🛠️', desc: '일상에서 유용하게 자주 쓸 수 있는 아이템' },
  { id: 'aesthetic', label: '심미성', icon: '✨', desc: '디자인이 예쁘고 공간을 빛내주는 아이템' },
  { id: 'emotional', label: '감성/분위기', icon: '🕯️', desc: '따뜻한 분위기와 힐링을 주는 아이템' },
  { id: 'health', label: '건강/웰빙', icon: '🌿', desc: '몸과 마음의 건강을 생각하는 웰빙 아이템' }
];

const PRODUCTS = [
  // === 음식 (Food) ===
  {
    id: 'food_pb_choco',
    name: '초코 생크림 케이크',
    brand: '파리바게뜨',
    category: '케이크',
    type: '음식',
    price: 28000,
    purposes: ['birthday', 'light'],
    ages: ['teens', '20s', '30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'aesthetic'],
    desc: '부드럽고 달콤한 초코 시트와 진한 생크림이 가득한 파리바게뜨의 스테디셀러 케이크입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=파리바게뜨%20초코%20생크림%20케이크'
  },
  {
    id: 'food_twosome_icebox',
    name: '떠먹는 아메리칸 로얄 밀크티 쉬폰/아이스박스',
    brand: '투썸플레이스',
    category: '케이크',
    type: '음식',
    price: 39000,
    purposes: ['birthday', 'anniversary', 'light'],
    ages: ['teens', '20s', '30s'],
    genders: ['female', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '마스카포네 크림과 오레오 쿠키가 듬뿍 들어가 젊은 층에 폭발적인 인기를 끄는 투썸플레이스의 시그니처 케이크입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=투썸플레이스%20아이스박스%20케이크'
  },
  {
    id: 'food_tous_sweet',
    name: '생크림 데코 케이크 2호',
    brand: '뚜레쥬르',
    category: '케이크',
    type: '음식',
    price: 26000,
    purposes: ['birthday', 'light', 'housewarming'],
    ages: ['teens', '20s', '30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical'],
    desc: '신선한 생크림과 달콤한 과일 데코레이션이 돋보이는 기본에 충실한 뚜레쥬르 생크림 케이크입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=뚜레쥬르%20생크림%20케이크'
  },
  {
    id: 'food_sb_tumbler',
    name: '스타벅스 SS 엘마 텀블러',
    brand: '스타벅스',
    category: '커피/차',
    type: '음식',
    price: 35000,
    purposes: ['birthday', 'graduation', 'light'],
    ages: ['teens', '20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'aesthetic'],
    desc: '스타벅스의 상징적인 보온/보냉 텀블러로 직장인과 학생들에게 가장 대중적이고 센스 있는 선물입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=스타벅스%20SS%20엘마%20텀블러'
  },
  {
    id: 'food_osulloc_set',
    name: '오설록 프리미엄 티 컬렉션',
    brand: '오설록',
    category: '커피/차',
    type: '음식',
    price: 28000,
    purposes: ['housewarming', 'graduation', 'light'],
    ages: ['20s', '30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['health', 'emotional'],
    desc: '제주의 맑은 자연을 담은 8가지 고급 블렌디드 티백으로 구성되어 차분한 휴식을 선물해 줍니다.',
    url: 'https://search.shopping.naver.com/search/all?query=오설록%20프리미엄%20티%20컬렉션'
  },
  {
    id: 'food_godiva_truffle',
    name: '골드 컬렉션 초콜릿 8개입',
    brand: '고디바',
    category: '초콜릿/디저트',
    type: '음식',
    price: 29000,
    purposes: ['anniversary', 'birthday', 'light'],
    ages: ['teens', '20s', '30s'],
    genders: ['female', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '벨기에 명품 초콜릿 브랜드 고디바의 시그니처 초콜릿 세트로 달콤하고 고급스러운 감동을 전합니다.',
    url: 'https://search.shopping.naver.com/search/all?query=고디바%20골드%20컬렉션%20초콜릿'
  },
  {
    id: 'food_macaron_gift',
    name: '수제 뚱카롱 10구 세트',
    brand: '마카롱연구소',
    category: '초콜릿/디저트',
    type: '음식',
    price: 19800,
    purposes: ['birthday', 'light'],
    ages: ['teens', '20s'],
    genders: ['female', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '두툼한 필링과 아기자기하고 화려한 색감으로 눈과 입을 동시에 사로잡는 수제 마카롱 세트입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=수제%20뚱카롱%20세트'
  },
  {
    id: 'food_ferrero_rocher',
    name: '페레로로쉐 T24',
    brand: '페레로로쉐',
    category: '초콜릿/디저트',
    type: '음식',
    price: 9900,
    purposes: ['light'],
    ages: ['teens', '20s', '30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical'],
    desc: '고소한 헤이즐넛과 바삭한 웨하스가 어우러진 가볍게 주고받기 가장 편한 세계적인 초콜릿입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=페레로로쉐%20T24'
  },

  // === 장식/리빙 (Decoration) ===
  {
    id: 'deco_philips_hue',
    name: '휴 고(Hue Go) 스마트 무드등 2세대',
    brand: '필립스',
    category: '무드등/조명',
    type: '장식/리빙',
    price: 99000,
    purposes: ['housewarming', 'birthday', 'anniversary'],
    ages: ['20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['aesthetic', 'emotional', 'practical'],
    desc: '스마트폰 연동을 통해 1,600만 가지 색상 조절이 가능한 포터블 무드등으로, 방 분위기를 획기적으로 바꿔줍니다.',
    url: 'https://search.shopping.naver.com/search/all?query=필립스%20휴%20고%20스마트%20무드등'
  },
  {
    id: 'deco_ikea_tokabo',
    name: '토카보(TOKABO) 버섯 스탠드 조명',
    brand: '이케아',
    category: '무드등/조명',
    type: '장식/리빙',
    price: 14900,
    purposes: ['housewarming', 'light'],
    ages: ['teens', '20s', '30s'],
    genders: ['female', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '귀여운 버섯 모양의 유리 스탠드로, 은은한 빛을 뿜어내며 인테리어 소품으로도 훌륭한 가성비 조명입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=이케아%20토카보%20조명'
  },
  {
    id: 'deco_lexon_mina',
    name: '미나(MINA) M 미니 LED 스탠드 조명',
    brand: '렉슨',
    category: '무드등/조명',
    type: '장식/리빙',
    price: 49000,
    purposes: ['birthday', 'housewarming', 'anniversary'],
    ages: ['20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '파리의 미니멀 디자인이 반영된 버섯 모양 버섯 조명으로, 방 안이나 캠핑지 등 어디서나 감성을 충전해 줍니다.',
    url: 'https://search.shopping.naver.com/search/all?query=렉슨%20미나%20조명'
  },
  {
    id: 'deco_yankee_warmer',
    name: '양키캔들 자캔들(S) + 미니 워머 세트',
    brand: '양키캔들',
    category: '향초/디퓨저',
    type: '장식/리빙',
    price: 32000,
    purposes: ['housewarming', 'anniversary', 'birthday'],
    ages: ['20s', '30s', '40s+'],
    genders: ['female', 'unisex'],
    features: ['emotional', 'aesthetic'],
    desc: '불을 붙이지 않고 전등 열로 은은하게 향을 퍼트리는 향초 워머 세트로, 집안 냄새 제거와 무드 형성에 좋습니다.',
    url: 'https://search.shopping.naver.com/search/all?query=양키캔들%20자캔들%20워머%20세트'
  },
  {
    id: 'deco_cocodor_diffuser',
    name: '시그니처 디퓨저 200ml 2개 세트',
    brand: '코코도르',
    category: '향초/디퓨저',
    type: '장식/리빙',
    price: 12900,
    purposes: ['housewarming', 'light'],
    ages: ['teens', '20s', '30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'emotional'],
    desc: '부담 없는 가격에 풍부한 발향을 자랑하는 대중적인 실내 방향 디퓨저 선물 세트입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=코코도르%20디퓨저%202개%20세트'
  },
  {
    id: 'deco_jomalone_diffuser',
    name: '라임 바질 앤 만다린 센트 서라운드 디퓨저',
    brand: '조말론',
    category: '향초/디퓨저',
    type: '장식/리빙',
    price: 135000,
    purposes: ['housewarming', 'anniversary'],
    ages: ['30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '조말론 런던의 대표적인 향을 인테리어 공간에 입히는 프리미엄 디퓨저로 집들이 선물로 최고의 대접을 받습니다.',
    url: 'https://search.shopping.naver.com/search/all?query=조말론%20디퓨저'
  },
  {
    id: 'deco_jaju_cushion',
    name: '메모리폼 등받이 쿠션',
    brand: '자주(JAJU)',
    category: '인테리어소품',
    type: '장식/리빙',
    price: 25900,
    purposes: ['housewarming', 'light'],
    ages: ['30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'health'],
    desc: '오래 앉아 근무하거나 독서하는 사람들에게 척추 자세를 바르게 지지해 주는 고밀도 메모리폼 쿠션입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=JAJU%20메모리폼%20등받이%20쿠션'
  },

  // === 화장품/뷰티 (Cosmetics) ===
  {
    id: 'beauty_dior_glow',
    name: '디올 어딕트 립 글로우 (국민립밤)',
    brand: '디올',
    category: '립스틱/립밤',
    type: '화장품/뷰티',
    price: 48000,
    purposes: ['birthday', 'anniversary', 'graduation'],
    ages: ['teens', '20s', '30s'],
    genders: ['female'],
    features: ['aesthetic', 'practical'],
    desc: '입술 온도에 반응하여 자연스럽고 생기 있는 컬러를 선사하는 디올의 시그니처 틴트 립밤입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=디올%20어딕트%20립%20글로우'
  },
  {
    id: 'beauty_chanel_cream',
    name: '라 크렘 망 (조개 핸드크림)',
    brand: '샤넬',
    category: '핸드크림',
    type: '화장품/뷰티',
    price: 84000,
    purposes: ['birthday', 'anniversary', 'graduation'],
    ages: ['20s', '30s', '40s+'],
    genders: ['female'],
    features: ['aesthetic', 'emotional'],
    desc: '한 손에 쏙 들어오는 인체공학적 조개 형태의 패키지에 담긴 촉촉하고 은은한 향의 명품 핸드크림입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=샤넬%20라%20크렘%20망%20핸드크림'
  },
  {
    id: 'beauty_mac_lipstick',
    name: '맥(MAC) 러스트글래스 립스틱',
    brand: '맥(MAC)',
    category: '립스틱/립밤',
    type: '화장품/뷰티',
    price: 39000,
    purposes: ['birthday', 'light'],
    ages: ['teens', '20s', '30s'],
    genders: ['female'],
    features: ['aesthetic', 'practical'],
    desc: '가볍고 촉촉하게 발리며 유리알처럼 투명하게 반짝이는 맑은 컬러감을 선사하는 립스틱입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=맥%20러스트글래스%20립스틱'
  },
  {
    id: 'beauty_tamburins_hand',
    name: '체인 핸드크림 65ml',
    brand: '탬버린즈',
    category: '핸드크림',
    type: '화장품/뷰티',
    price: 32000,
    purposes: ['birthday', 'light', 'graduation'],
    ages: ['20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '감각적인 오브제 형태의 체인 디자인이 돋보이는 탬버린즈의 시그니처 퍼퓸 핸드크림입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=탬버린즈%20체인%20핸드크림'
  },
  {
    id: 'beauty_aesop_balm',
    name: '레저렉션 아로마틱 핸드 밤 75ml',
    brand: '이솝(Aesop)',
    category: '핸드크림',
    type: '화장품/뷰티',
    price: 39000,
    purposes: ['birthday', 'housewarming', 'light'],
    ages: ['20s', '30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'health', 'emotional'],
    desc: '시트러스와 허브 향이 심신의 편안함을 주며 끈적임 없이 깊은 보습을 선사하는 자연주의 핸드 밤입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=이솝%20레저렉션%20핸드밤'
  },
  {
    id: 'beauty_loccitane_shea',
    name: '시어 버터 드라이 스킨 핸드 크림 75ml',
    brand: '록시땅',
    category: '핸드크림',
    type: '화장품/뷰티',
    price: 29000,
    purposes: ['light', 'birthday'],
    ages: ['teens', '20s', '30s', '40s+'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'health'],
    desc: '시어 버터가 20% 함유되어 건조한 손을 완벽하게 보호해 주며 누구나 호불호 없이 좋아하는 베스트셀러 제품입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=록시땅%20시어버터%20핸드크림'
  },
  {
    id: 'beauty_diptyque_perfume',
    name: '오 드 뚜왈렛 플레르 드 뽀 75ml',
    brand: '디프티크',
    category: '향수',
    type: '화장품/뷰티',
    price: 220000,
    purposes: ['anniversary', 'birthday'],
    ages: ['20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['emotional', 'aesthetic'],
    desc: '살결 냄새처럼 부드럽고 매혹적인 머스크 향으로 많은 이들의 인생 향수로 꼽히는 고품격 딥티크 퍼퓸입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=딥티크%20플레르드뽀%20향수'
  },

  // === IT/가전 (Electronics) ===
  {
    id: 'elec_kakao_hum',
    name: '카카오프렌즈 피규어 미니 가습기',
    brand: '카카오프렌즈',
    category: '소형가전',
    type: 'IT/가전',
    price: 24900,
    purposes: ['birthday', 'light', 'graduation'],
    ages: ['teens', '20s'],
    genders: ['female', 'unisex'],
    features: ['aesthetic', 'practical'],
    desc: '귀여운 라이언/춘식이 피규어가 올려진 미니 가습기로 사무실 데스크테리어로 높은 실용성과 미관을 지닙니다.',
    url: 'https://search.shopping.naver.com/search/all?query=카카오프렌즈%20미니%20가습기'
  },
  {
    id: 'elec_logitech_pebble',
    name: '페블 M350 무소음 무선 마우스',
    brand: '로지텍',
    category: 'PC/모바일 주변기기',
    type: 'IT/가전',
    price: 29900,
    purposes: ['graduation', 'birthday', 'light'],
    ages: ['teens', '20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'aesthetic'],
    desc: '조약돌 모양의 얇고 심플한 디자인과 조용한 클릭 소리로 대학생 인강용 및 사무용 필수 아이템입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=로지텍%20페블%20M350%20마우스'
  },
  {
    id: 'elec_instax_mini',
    name: '인스탁스 미니 12 폴라로이드 카메라',
    brand: '인스탁스',
    category: '카메라/음향',
    type: 'IT/가전',
    price: 129000,
    purposes: ['anniversary', 'birthday', 'graduation'],
    ages: ['teens', '20s'],
    genders: ['female', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '화사하고 둥글둥글한 디자인과 조작이 아주 간편하여 아날로그 사진의 즉각적인 추억을 선사하는 카메라입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=인스탁스%20미니%2012'
  },
  {
    id: 'elec_sony_xm5',
    name: 'WH-1000XM5 무선 노이즈 캔슬링 헤드폰',
    brand: '소니',
    category: '카메라/음향',
    type: 'IT/가전',
    price: 449000,
    purposes: ['birthday', 'graduation', 'anniversary'],
    ages: ['teens', '20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'aesthetic'],
    desc: '동급 최고의 노이즈 캔슬링 성능과 세련된 슬림 실루엣 디자인으로 인기를 모으는 트렌디한 헤드폰입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=소니%20WH-1000XM5%20헤드폰'
  },
  {
    id: 'elec_jbl_go4',
    name: 'JBL GO 4 미니 블루투스 스피커',
    brand: 'JBL',
    category: '카메라/음향',
    type: 'IT/가전',
    price: 49000,
    purposes: ['birthday', 'graduation', 'light', 'housewarming'],
    ages: ['teens', '20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'emotional'],
    desc: '아웃도어에 최적화된 방수 미니 스피커로 한 손에 쏙 들어오며 웅장한 사운드를 연출합니다.',
    url: 'https://search.shopping.naver.com/search/all?query=JBL%20GO%204%20스피커'
  },

  // === 패션/잡화 (Fashion) ===
  {
    id: 'fashion_polo_muffler',
    name: '클래식 울 머플러 목도리',
    brand: '폴로 랄프로렌',
    category: '머플러/모자',
    type: '패션/잡화',
    price: 89000,
    purposes: ['birthday', 'anniversary'],
    ages: ['20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['practical', 'aesthetic'],
    desc: '포니 자수가 박힌 고품질 울 혼방 목도리로, 깔끔한 댄디 룩을 연출하는 시대를 타지 않는 패션 선물입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=폴로%20랄프로렌%20울%20머플러'
  },
  {
    id: 'fashion_jill_wallet',
    name: '가죽 레터링 카드홀더 지갑',
    brand: '질스튜어트',
    category: '지갑/카드지갑',
    type: '패션/잡화',
    price: 58000,
    purposes: ['graduation', 'birthday'],
    ages: ['20s', '30s'],
    genders: ['female', 'unisex'],
    features: ['practical', 'aesthetic'],
    desc: '견고한 사피아노 가죽에 은은한 메탈 로고 레터링이 들어간 세련되고 슬림한 카드 홀더 지갑입니다.',
    url: 'https://search.shopping.naver.com/search/all?query=질스튜어트%20카드지갑'
  },
  {
    id: 'fashion_maison_key',
    name: '폭스 헤드 레더 키링/키홀더',
    brand: '메종키츠네',
    category: '에코백/키링',
    type: '패션/잡화',
    price: 75000,
    purposes: ['birthday', 'light', 'graduation'],
    ages: ['20s', '30s'],
    genders: ['female', 'male', 'unisex'],
    features: ['aesthetic', 'emotional'],
    desc: '메종키츠네의 여우 얼굴 로고 모양 가죽 패치 키링으로 백팩이나 차 키 등에 달아 포인트를 주기에 좋습니다.',
    url: 'https://search.shopping.naver.com/search/all?query=메종키츠네%20키링'
  },
  {
    id: 'fashion_emis_bag',
    name: '와펜 에코백 숄더백',
    brand: '이미스(emis)',
    category: '에코백/키링',
    type: '패션/잡화',
    price: 32000,
    purposes: ['birthday', 'light'],
    ages: ['teens', '20s'],
    genders: ['female'],
    features: ['practical', 'aesthetic'],
    desc: '셀럽들이 애용하는 트렌디 라이프스타일 브랜드 이미스의 대표 에코백으로 가볍고 힙한 코디에 어울립니다.',
    url: 'https://search.shopping.naver.com/search/all?query=이미스%20에코백'
  }
];

// Export modules if running in Node.js environment (for potential tests), or make global for browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PURPOSES, AGES, GENDERS, PRICES, FEATURES, PRODUCTS };
}
