export type ResourceCategory = 'packaging' | 'everyday';
export type StrategyType = '재활용' | '재사용' | '줄이기';

export interface ProcessStep {
  stepNumber: number;
  title: string;
  shortLabel: string;
  description: string;
  keyAction: string;
  visualType:
    | 'sort'
    | 'collect'
    | 'shred'
    | 'wash'
    | 'melt'
    | 'pulp'
    | 'magnet'
    | 'compress'
    | 'product'
    | 'reuse'
    | 'reduce'
    | 'energy';
}

export interface ResourceItem {
  id: string;
  name: string;
  subtitle: string;
  category: ResourceCategory;
  categoryLabel: string;
  sourceLabel: string;
  strategies: StrategyType[];
  keywords: string[];
  summary: string;
  howToSeparate: string;
  rebornProducts: string[];
  funFact: string;
  notebookDraft: {
    target: string;
    method: string;
    outcome: string;
    fullSentence: string;
  };
  energyLimitNote: string;
  accentHex: string;
  interactiveMode?: 'magnet' | 'glass-dual';
  steps: ProcessStep[];
  altSteps?: ProcessStep[];
}

export const RESOURCES: ResourceItem[] = [
  {
    id: 'pet-bottle',
    name: '투명 페트병',
    subtitle: '음료수병 · 생수병 (PET)',
    category: 'packaging',
    categoryLabel: '포장재 재활용',
    sourceLabel: '한국순환자원유통지원센터(KORA) 기준',
    strategies: ['재활용'],
    keywords: [
      '페트병',
      '투명 페트병',
      '생수병',
      '음료수병',
      '플라스틱',
      '옷',
      '신발',
      '섬유',
      '가방',
      '에코백',
      '라벨',
      '플레이크',
      '펠릿',
    ],
    summary:
      '깨끗하게 모은 투명 페트병은 잘게 부수고 녹여 실(섬유)로 뽑아낸 뒤, 옷이나 신발, 가방 같은 새 제품으로 다시 태어나요.',
    howToSeparate:
      '내용물을 깨끗이 비우고, 비닐 상표(라벨)를 뗀 뒤, 찌그러뜨려서 뚜껑을 닫아 투명 페트병 전용함에 넣어요.',
    rebornProducts: ['티셔츠·운동복 등 의류', '운동화(신발)', '에코백·가방', '새 음료용기·화장품 통'],
    funFact:
      '500mL 투명 페트병 약 15~20개를 모으면 우리가 입을 수 있는 티셔츠 한 벌을 만들 수 있어요.',
    notebookDraft: {
      target: '투명 페트병',
      method: '내용물을 비우고 라벨을 떼어 분리수거한 뒤, 잘게 부수고 녹여 섬유(실)로 만들어',
      outcome: '옷이나 신발, 가방을 만든다',
      fullSentence:
        '투명 페트병을 분리수거하여 잘게 부수고 녹여 섬유로 만들어 옷이나 신발, 가방을 만든다.',
    },
    energyLimitNote:
      '페트병을 부수고 씻고 높은 열로 녹이는 과정에서도 물과 전기 에너지가 쓰이므로, 다회용 물병(텀블러)을 쓰는 것이 더 좋아요.',
    accentHex: '#0284C7',
    steps: [
      {
        stepNumber: 1,
        title: '비우고, 떼고, 찌그러뜨려 분리배출',
        shortLabel: '올바른 분리배출',
        description:
          '음료가 남지 않게 헹구고, 겉면의 비닐 라벨을 떼어내요. 부피를 줄이기 위해 꾹 눌러 뚜껑을 닫고 배출합니다.',
        keyAction: '투명 페트병만 따로 모으면 품질이 훨씬 높아져요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '선별장에서 깨끗한 페트병 고르기',
        shortLabel: '광학 선별',
        description:
          '수거된 페트병은 선별장으로 이동해요. 빛을 비추는 센서(광학 선별기)로 색깔 있는 병이나 다른 플라스틱을 골라냅니다.',
        keyAction: '이물질이 섞이지 않은 순수한 투명 페트병만 통과해요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '잘게 부수고 씻어 알갱이(펠릿) 만들기',
        shortLabel: '분쇄 · 세척 · 펠릿',
        description:
          '페트병을 손톱만 한 조각(플레이크)으로 부수고, 물에 깨끗이 씻어 접착제를 없앤 뒤 녹여서 쌀알 같은 알갱이(펠릿)로 만들어요.',
        keyAction: '플레이크 → 펠릿 과정을 거쳐 재생 원료가 완성돼요.',
        visualType: 'shred',
      },
      {
        stepNumber: 4,
        title: '가느다란 실로 뽑아 옷과 신발 제작',
        shortLabel: '옷 · 신발 재탄생',
        description:
          '깨끗한 재생 펠릿을 녹여 아주 가는 실(장섬유)로 뽑아낸 뒤 천을 짜서 운동복, 티셔츠, 신발, 가방을 만들어요.',
        keyAction: '버려지던 페트병이 튼튼한 섬유 제품으로 변신해요.',
        visualType: 'product',
      },
    ],
  },
  {
    id: 'glass-bottle',
    name: '유리병',
    subtitle: '음료병 · 잼병 · 빈 용기',
    category: 'packaging',
    categoryLabel: '포장재 재활용',
    sourceLabel: '한국순환자원유통지원센터(KORA) 기준',
    strategies: ['재사용', '재활용'],
    keywords: [
      '유리병',
      '유리',
      '병',
      '세척',
      '소독',
      '재사용',
      '녹여서',
      '새 유리병',
      '건축자재',
      '보도블록',
      '색상별',
    ],
    summary:
      '유리병은 깨지지 않은 병을 깨끗이 씻어 그대로 다시 쓰거나(재사용), 잘게 부수고 녹여 새 유리병과 건축 자재로 만들어요(재활용).',
    howToSeparate:
      '내용물을 비우고 물로 헹군 뒤, 담배꽁초나 이물질을 넣지 않고 깨지지 않게 유리병 수거함에 넣어요.',
    rebornProducts: ['세척 후 다시 채우는 음료병', '새 유리병·유리컵', '유리 타일·건축 자재', '도로용 유리알'],
    funFact:
      '빈 병을 깨뜨리지 않고 세척해 그대로 재사용하면, 유리를 새로 녹일 때보다 에너지를 훨씬 많이 아낄 수 있어요.',
    notebookDraft: {
      target: '유리병',
      method: '분리수거하여 깨끗이 세척·소독해 다시 사용하거나, 잘게 부수어 녹여서',
      outcome: '새 유리병이나 건축 자재로 만든다',
      fullSentence:
        '유리병을 분리수거하여 세척해서 다시 사용하거나, 부수어 녹여서 새 유리병과 유리 제품을 만든다.',
    },
    energyLimitNote:
      '유리를 녹이려면 1,400℃가 넘는 아주 높은 온도가 필요해 에너지가 많이 쓰여요. 깨지지 않게 배출해 재사용하는 것이 훨씬 효율적이에요.',
    accentHex: '#0D9488',
    interactiveMode: 'glass-dual',
    steps: [
      {
        stepNumber: 1,
        title: '깨지지 않게 비우고 헹궈 배출하기',
        shortLabel: '분리배출',
        description:
          '유리병 속 남은 음료나 소스를 비우고 헹궈요. 금속·플라스틱 뚜껑은 따로 빼고, 병이 깨지지 않도록 조심해서 배출합니다.',
        keyAction: '깨진 유리는 재활용이 어려워 신문지에 싸서 종량제 봉투에 버려요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '색깔별·상태별 선별하기',
        shortLabel: '색상별 선별',
        description:
          '선별장에서 무색(투명), 녹색, 갈색 유리병으로 나누어요. 흠집이 없고 그대로 쓸 수 있는 병은 재사용 과정으로 보냅니다.',
        keyAction: '색이 섞이지 않게 나누어야 맑은 새 유리를 만들 수 있어요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '잘게 부수어(파쇄) 용광로에서 녹이기',
        shortLabel: '파쇄 · 용융',
        description:
          '재사용하기 어려운 유리병은 잘게 부수어 유리 조각(컬릿)을 만든 뒤, 아주 뜨거운 가마에 넣어 물처럼 녹여요.',
        keyAction: '유리 조각을 섞어 녹이면 모래만으로 만들 때보다 연료를 아낄 수 있어요.',
        visualType: 'melt',
      },
      {
        stepNumber: 4,
        title: '새 유리병과 건축 자재로 탄생',
        shortLabel: '새 유리 제품',
        description:
          '녹은 유리를 틀에 부어 새 음료병이나 잼병으로 만들고, 일부는 단단한 건축 타일이나 도로 포장 재료로 활용해요.',
        keyAction: '광물 자원(규사)을 덜 캐내어 자연을 지킬 수 있어요.',
        visualType: 'product',
      },
    ],
    altSteps: [
      {
        stepNumber: 1,
        title: '빈 병 그대로 모아 반납·배출하기',
        shortLabel: '빈 병 수거',
        description:
          '보증금 표시가 있는 빈 병이나 상태가 깨끗한 유리병을 깨지지 않게 마트나 전용 수거함으로 모아 회수해요.',
        keyAction: '유리병에 이물질을 넣지 않는 것이 재사용의 첫걸음이에요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '깨짐·금 간 곳 꼼꼼히 검사하기',
        shortLabel: '안전 검사',
        description:
          '공장으로 모인 유리병 중 입구가 깨졌거나 미세한 금이 간 병을 기계로 정확하게 골라냅니다.',
        keyAction: '튼튼하고 안전한 유리병만 재사용할 수 있어요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '고온 살균 세척 및 라벨 제거',
        shortLabel: '세척 · 소독',
        description:
          '뜨거운 물과 전용 세척액으로 병 안팎을 여러 번 씻고 소독해 새 병처럼 깨끗하게 만들어요.',
        keyAction: '다시 녹이지 않으므로 에너지를 크게 절약해요.',
        visualType: 'wash',
      },
      {
        stepNumber: 4,
        title: '음료를 다시 채워 재사용하기',
        shortLabel: '유리병 재사용',
        description:
          '소독을 마친 깨끗한 유리병에 새 음료를 채우고 라벨을 붙여 가게로 다시 보내요. 한 병을 여러 번 반복해 쓸 수 있어요.',
        keyAction: '자원 낭비와 쓰레기를 동시에 줄이는 최고의 방법이에요.',
        visualType: 'reuse',
      },
    ],
  },
  {
    id: 'paper-carton',
    name: '종이팩 (우유팩·주스팩)',
    subtitle: '일반팩 · 멸균팩 (고급 천연 펄프)',
    category: 'packaging',
    categoryLabel: '포장재 재활용',
    sourceLabel: '한국순환자원유통지원센터(KORA) 기준',
    strategies: ['재활용'],
    keywords: [
      '종이팩',
      '우유팩',
      '주스팩',
      '멸균팩',
      '펄프',
      '화장지',
      '휴지',
      '키친타월',
      '티슈',
      '나무',
      '산림',
    ],
    summary:
      '우유팩과 주스팩은 아주 좋은 천연 나무 펄프로 만들어져 있어요. 일반 종이와 따로 모으면 부드러운 화장지와 키친타월로 재탄생해요.',
    howToSeparate:
      '내용물을 비우고 물로 헹군 뒤, 가위로 펼쳐 말려서 일반 폐지가 아닌 ‘종이팩 전용 수거함’에 넣어요.',
    rebornProducts: ['두루마리 화장지', '미용 티슈', '키친타월', '종이 포장 상자'],
    funFact:
      '우리나라에서 1년 동안 버려지는 종이팩을 모두 재활용하면 20년 자란 나무 약 130만 그루를 지킬 수 있어요.',
    notebookDraft: {
      target: '종이팩(우유팩·주스팩)',
      method: '물로 헹구고 펼쳐서 일반 종이와 따로 분리수거한 뒤, 물에 풀어 고급 펄프를 뽑아내어',
      outcome: '화장지나 키친타월, 미용 티슈를 만든다',
      fullSentence:
        '종이팩(우유팩)을 일반 종이와 따로 분리수거하여 펄프를 추출해 화장지나 키친타월을 만든다.',
    },
    energyLimitNote:
      '종이팩 안쪽의 얇은 비닐 코팅을 떼어내는 데 물과 시간이 많이 들기 때문에, 일반 종이와 섞이지 않게 배출하는 것이 꼭 필요해요.',
    accentHex: '#059669',
    steps: [
      {
        stepNumber: 1,
        title: '비우고 헹구어 펼쳐서 말리기',
        shortLabel: '전용 분리배출',
        description:
          '우유나 주스가 상하지 않게 물로 헹군 뒤, 납작하게 펼치거나 잘라 말려요. 반드시 일반 신문·박스 종이와 따로 모읍니다.',
        keyAction: '일반 폐지와 섞이면 재활용되지 못하고 버려질 수 있어요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '종이팩만 모아 재활용 공장으로 운반',
        shortLabel: '수거 · 선별',
        description:
          '주민센터나 종이팩 수거함에서 모인 팩을 일반팩(우유팩)과 안쪽에 은박이 있는 멸균팩으로 나누어 공장으로 보내요.',
        keyAction: '종이팩에는 길고 튼튼한 고급 천연 펄프가 들어 있어요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '물에 풀어 펄프와 비닐 막 분리(해리)',
        shortLabel: '물에 풀기 (해리)',
        description:
          '커다란 통에 물과 종이팩을 넣고 오랫동안 저어 주면 종이 섬유(펄프)는 물에 풀리고, 코팅된 비닐 막만 따로 걸러져요.',
        keyAction: '일반 종이보다 오래 풀어야 하므로 전용 기계가 필요해요.',
        visualType: 'pulp',
      },
      {
        stepNumber: 4,
        title: '부드러운 화장지와 키친타월 완성',
        shortLabel: '화장지 재탄생',
        description:
          '깨끗하게 걸러낸 고급 펄프를 얇게 펴서 말리면 우리가 매일 쓰는 부드러운 두루마리 화장지, 티슈, 키친타월이 돼요.',
        keyAction: '산림 자원(나무)을 베지 않고도 질 좋은 종이 제품을 얻어요.',
        visualType: 'product',
      },
    ],
  },
  {
    id: 'metal-can',
    name: '금속캔 (철 캔 · 알루미늄 캔)',
    subtitle: '음료수 캔 · 통조림 캔',
    category: 'packaging',
    categoryLabel: '포장재 재활용',
    sourceLabel: '한국순환자원유통지원센터(KORA) 기준',
    strategies: ['재활용'],
    keywords: [
      '금속캔',
      '캔',
      '철 캔',
      '알루미늄 캔',
      '자석',
      '자력선별',
      '통조림',
      '광물',
      '자동차',
      '금속',
      '새 캔',
    ],
    summary:
      '버려지는 철 캔과 알루미늄 캔은 자석으로 쉽게 나눈 뒤 녹여서 새 캔이나 자동차·가전제품의 금속 부품으로 다시 만들어요.',
    howToSeparate:
      '내용물을 비우고 물로 헹군 뒤 찌그러뜨려 배출해요. 플라스틱 뚜껑은 떼어내고, 부탄가스는 구멍을 뚫어 가스를 완전히 빼야 안전해요.',
    rebornProducts: ['새 알루미늄 음료 캔', '철근·건축용 철강재', '자동차·자전거 부품', '가전제품 금속 부품'],
    funFact:
      '알루미늄 캔을 재활용하면 땅속 광석에서 새 알루미늄을 뽑아낼 때보다 전기 에너지를 약 95%나 절약할 수 있어요!',
    notebookDraft: {
      target: '금속캔(철 캔·알루미늄 캔)',
      method: '분리수거하여 자석으로 철과 알루미늄을 나눈 뒤 압축하고 용광로에서 녹여',
      outcome: '새 음료 캔이나 자동차 부품, 금속 제품을 만든다',
      fullSentence:
        '철 캔과 알루미늄 캔을 분리수거해 자석으로 나눈 뒤 녹여서 새 캔이나 금속 제품을 만든다.',
    },
    energyLimitNote:
      '금속은 재활용 효과가 아주 크지만, 수거하고 녹이는 과정에서 여전히 연료와 온실가스가 발생해요.',
    accentHex: '#475569',
    interactiveMode: 'magnet',
    steps: [
      {
        stepNumber: 1,
        title: '내용물 비우고 찌그러뜨려 배출하기',
        shortLabel: '분리배출',
        description:
          '음료수나 통조림 기름을 깨끗이 비우고 헹군 뒤 캔 수거함에 넣어요. 담배꽁초 같은 이물질이 들어가면 안 돼요.',
        keyAction: '플라스틱 뚜껑은 따로 분리해 배출해요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '자석으로 철 캔과 알루미늄 캔 나누기',
        shortLabel: '자석 선별',
        description:
          '철 캔은 자석에 붙고 알루미늄 캔은 자석에 붙지 않는 성질을 이용해, 자력 선별기로 두 종류의 캔을 자동으로 분리해요.',
        keyAction: '실험관찰 3번 생각 톡! 자석의 성질을 활용한 과학적 분리예요.',
        visualType: 'magnet',
      },
      {
        stepNumber: 3,
        title: '단단하게 압축해 용광로에서 녹이기',
        shortLabel: '압축 · 용융',
        description:
          '종류별로 나눈 캔을 운반하기 쉽게 네모난 덩어리로 압축한 뒤, 뜨거운 용광로(용해로)에 넣어 순수한 쇳물로 녹여요.',
        keyAction: '겉면의 페인트와 불순물은 뜨거운 열로 제거해요.',
        visualType: 'melt',
      },
      {
        stepNumber: 4,
        title: '새 캔과 튼튼한 금속 제품으로 탄생',
        shortLabel: '금속 제품 제작',
        description:
          '녹인 금속을 판이나 덩어리(괴)로 굳혀 새 알루미늄 캔, 자전거와 자동차 부품, 건축용 철강재로 다시 만들어요.',
        keyAction: '땅속 광물 자원을 캐내는 양을 크게 줄일 수 있어요.',
        visualType: 'product',
      },
    ],
  },
  {
    id: 'plastic-container',
    name: '일반 플라스틱 용기',
    subtitle: '세제통 · 샴푸통 · 반찬통 · 요거트병',
    category: 'packaging',
    categoryLabel: '포장재 재활용',
    sourceLabel: '한국순환자원유통지원센터(KORA) 기준',
    strategies: ['재활용'],
    keywords: [
      '플라스틱',
      '폐플라스틱',
      '세제통',
      '샴푸통',
      '용기',
      '화분',
      '벤치',
      '의자',
      '상자',
      '펠릿',
      '열분해',
    ],
    summary:
      '페트병 외의 세제통·샴푸통 같은 플라스틱 용기는 재질별로 나누어 녹인 뒤 화분, 공원 벤치, 운반 상자 등으로 다시 만들어요.',
    howToSeparate:
      '내용물을 깨끗이 씻고 펌프 속 금속 스프링이나 다른 재질 부품은 떼어낸 뒤 플라스틱 수거함에 넣어요.',
    rebornProducts: ['화분·꽃병', '공원용 재활용 벤치', '물건 나르는 공업용 상자(파렛트)', '재생 연료유(열분해)'],
    funFact:
      '플라스틱 바닥이나 옆면을 보면 삼각형 표시 안에 PP, PE, PS 같은 기호가 적혀 있어요. 같은 재질끼리 모을수록 잘 재활용돼요.',
    notebookDraft: {
      target: '일반 플라스틱 용기(세제통·샴푸통 등)',
      method: '이물질과 다른 재질을 떼어 분리수거하고 재질별로 나누어 부수고 녹여',
      outcome: '화분이나 공원 벤치, 운반용 상자를 만든다',
      fullSentence:
        '폐플라스틱 용기를 재질별로 분리수거하여 부수고 녹여 화분이나 공원 벤치, 상자 등을 만든다.',
    },
    energyLimitNote:
      '플라스틱은 여러 번 재활용할수록 품질이 점점 떨어져서 무한정 다시 만들기는 어려워요. 처음부터 일회용 플라스틱을 덜 쓰는 것이 중요해요.',
    accentHex: '#2563EB',
    steps: [
      {
        stepNumber: 1,
        title: '헹구고 다른 재질(스프링·고무) 빼기',
        shortLabel: '이물질 제거',
        description:
          '세제나 음식이 남지 않도록 물로 헹궈요. 샴푸 펌프 속 금속 스프링이나 고무 패킹처럼 플라스틱이 아닌 부분은 따로 빼요.',
        keyAction: '깨끗한 플라스틱일수록 새 원료로 쓰기 좋아요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '플라스틱 종류(PE·PP 등)별로 선별',
        shortLabel: '재질별 선별',
        description:
          '플라스틱도 종류에 따라 녹는 온도가 달라요. 선별장에서 센서와 물에 뜨는 성질을 이용해 비슷한 재질끼리 분류합니다.',
        keyAction: '서로 다른 플라스틱이 섞이면 제품이 약해져요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '잘게 파쇄하고 세척해 재생 펠릿 제조',
        shortLabel: '파쇄 · 재생 원료',
        description:
          '잘게 부수고 씻어낸 플라스틱 조각을 녹여 작고 균일한 알갱이(재생 펠릿)로 만들어요. 일부는 열분해해 연료유로 바꾸기도 해요.',
        keyAction: '석유를 새로 뽑아 쓰지 않고도 플라스틱 원료를 얻어요.',
        visualType: 'shred',
      },
      {
        stepNumber: 4,
        title: '화분, 벤치, 운반 상자로 변신',
        shortLabel: '성형 제품 제작',
        description:
          '재생 펠릿을 틀에 넣고 찍어 내어 튼튼한 화분, 공원 벤치, 과일·물건 운반용 상자(파렛트) 등으로 재탄생시켜요.',
        keyAction: '생활 주변의 많은 플라스틱 제품이 재생 원료로 만들어져요.',
        visualType: 'product',
      },
    ],
  },
  {
    id: 'styrofoam',
    name: '스티로폼 (발포합성수지)',
    subtitle: '택배 상자 · 가전제품 완충재',
    category: 'packaging',
    categoryLabel: '포장재 재활용',
    sourceLabel: '한국순환자원유통지원센터(KORA) 기준',
    strategies: ['재활용'],
    keywords: [
      '스티로폼',
      '발포합성수지',
      '택배',
      '상자',
      '완충재',
      '액자',
      '단열재',
      '건축',
      '인테리어',
      '테이프',
    ],
    summary:
      '부피가 큰 하얀 스티로폼은 테이프를 떼어 모은 뒤 열로 녹여 부피를 줄이면 액자 틀, 건축용 단열재, 인테리어 자재로 다시 태어나요.',
    howToSeparate:
      '상자에 붙은 테이프, 택배 운송장, 스티커를 모두 떼어내고, 깨끗한 흰색 스티로폼만 배출해요. 음식물이 묻은 컵라면 용기는 씻어도 안 지워지면 일반 쓰레기예요.',
    rebornProducts: ['액자 틀(몰딩)', '집을 따뜻하게 하는 건축 단열재', '실내 인테리어 장식 자재', '플라스틱 성형 제품'],
    funFact:
      '스티로폼은 약 98%가 공기이고 2%만 플라스틱이에요. 그래서 열로 녹이면 부피가 50분의 1 정도로 아주 작아져요!',
    notebookDraft: {
      target: '스티로폼(발포합성수지)',
      method: '테이프와 스티커를 떼어 분리수거하고 열로 녹여 부피를 줄인 뒤 재생 원료로 만들어',
      outcome: '액자 틀이나 건축용 단열재, 인테리어 자재를 만든다',
      fullSentence:
        '스티로폼의 테이프와 운송장을 떼어 분리수거한 뒤 열로 녹여 액자 틀이나 건축용 단열재를 만든다.',
    },
    energyLimitNote:
      '스티로폼에 테이프나 음식물이 남아 있으면 재활용 기계가 고장 나거나 태워 버려야 해요. 깨끗하게 비우고 떼는 습관이 중요해요.',
    accentHex: '#0891B2',
    steps: [
      {
        stepNumber: 1,
        title: '테이프·운송장 떼어내고 깨끗이 배출',
        shortLabel: '이물질 제거',
        description:
          '스티로폼 상자에 붙어 있는 테이프, 배송 스티커, 얼음팩 등을 남김없이 떼어낸 뒤 바람에 날리지 않게 배출해요.',
        keyAction: '색깔이 있거나 코팅된 스티로폼은 재활용이 어려워요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '깨끗한 흰색 스티로폼만 따로 모으기',
        shortLabel: '수거 · 선별',
        description:
          '선별장에서 오염되지 않은 순수한 흰색 스티로폼을 골라내고, 붙어 있는 작은 테이프 조각까지 한 번 더 제거해요.',
        keyAction: '가볍고 부피가 커서 날리지 않게 묶어 운반해요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '열로 녹여 공기를 빼고 덩어리로 만들기',
        shortLabel: '감용 (부피 줄이기)',
        description:
          '감용기라는 기계에 넣고 열을 가하면 스티로폼 속 공기가 빠지면서 부피가 쏙 줄어들고 단단한 원료 덩어리(인고트)가 돼요.',
        keyAction: '공기를 빼내면 트럭 한 대에 훨씬 많은 자원을 실을 수 있어요.',
        visualType: 'compress',
      },
      {
        stepNumber: 4,
        title: '액자 틀과 건축 단열재로 변신',
        shortLabel: '단열재 · 액자 제작',
        description:
          '만들어진 재생 원료를 다시 가공해 그림을 넣는 액자 틀, 벽면 인테리어 몰딩, 겨울철 추위를 막는 건축용 단열재로 만들어요.',
        keyAction: '버려지면 500년 넘게 썩지 않는 스티로폼이 유용한 자원이 돼요.',
        visualType: 'product',
      },
    ],
  },
  {
    id: 'vinyl-film',
    name: '비닐류 (포장 비닐·에어캡)',
    subtitle: '과자 봉지 · 라면 봉지 · 비닐봉투 · 뽁뽁이',
    category: 'packaging',
    categoryLabel: '포장재 재활용',
    sourceLabel: '한국순환자원유통지원센터(KORA) 기준',
    strategies: ['재활용'],
    keywords: [
      '비닐',
      '과자봉지',
      '라면봉지',
      '비닐봉투',
      '에어캡',
      '뽁뽁이',
      '의자',
      '마대',
      '패널',
      '고형연료',
    ],
    summary:
      '깨끗하게 모은 비닐 봉지와 과자 봉지는 잘게 썰고 열로 녹여 단단한 플라스틱 의자, 바닥 패널, 공업용 자재나 연료로 재활용해요.',
    howToSeparate:
      '과자 부스러기나 양념을 털어내고 깨끗이 헹군 뒤, 딱지처럼 접지 말고 투명 봉투에 모아 비닐류 수거함에 넣어요.',
    rebornProducts: ['단단한 플라스틱 의자·화분', '공사장 바닥 패널·건축 자재', '재활용 마대 자루', '고형 연료·재생 기름'],
    funFact:
      '비닐을 딱지 모양으로 작게 접어 버리면 선별장 기계가 이물질로 착각해 재활용하지 못할 수 있어요. 펴서 모아 버려야 해요!',
    notebookDraft: {
      target: '비닐류(과자 봉지·비닐봉투 등)',
      method: '이물질을 없애 분리수거한 뒤 잘게 부수고 열로 녹여 재생 원료로 만들어',
      outcome: '단단한 플라스틱 의자나 건축 패널, 재생 연료를 만든다',
      fullSentence:
        '깨끗한 비닐류를 분리수거하여 부수고 녹여서 플라스틱 의자나 건축용 패널, 재생 연료로 만든다.',
    },
    energyLimitNote:
      '비닐은 얇고 여러 재질이 섞인 경우가 많아 재활용 효율이 낮아요. 장바구니를 사용해 비닐봉투 사용 자체를 줄이는 것이 가장 좋아요.',
    accentHex: '#7C3AED',
    steps: [
      {
        stepNumber: 1,
        title: '이물질 털어내고 펴서 비닐함에 배출',
        shortLabel: '깨끗이 분리배출',
        description:
          '과자 부스러기나 라면 스프가 묻지 않게 털어내고 헹군 뒤, 접지 말고 투명 봉투에 모아 비닐 수거함에 넣어요.',
        keyAction: '테이프나 음식물이 심하게 묻은 비닐은 일반 쓰레기로 버려요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '바람으로 가벼운 비닐만 골라내기',
        shortLabel: '풍력 선별',
        description:
          '선별장에서 바람을 불어 무거운 쓰레기는 아래로 떨어뜨리고 가벼운 비닐류만 따로 날려 모읍니다.',
        keyAction: '비닐이 펴져 있어야 바람에 잘 날려 선별돼요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '잘게 썰고 열로 녹여 단단한 칩 만들기',
        shortLabel: '파쇄 · 용융',
        description:
          '모은 비닐을 잘게 자르고 열로 녹여 압출하면 얇던 비닐이 단단한 재생 플라스틱 알갱이(칩)로 바뀌어요.',
        keyAction: '다른 성분이 섞인 비닐은 열분해해 기름이나 연료로 쓰기도 해요.',
        visualType: 'melt',
      },
      {
        stepNumber: 4,
        title: '플라스틱 의자·바닥 패널 등으로 변신',
        shortLabel: '새 제품 · 에너지',
        description:
          '단단해진 재생 원료를 틀에 넣어 공원 의자, 공사장 안전 발판, 바닥 패널, 화분 등으로 만들어요.',
        keyAction: '땅에 묻히면 썩지 않는 비닐을 새로운 자원으로 되살려요.',
        visualType: 'product',
      },
    ],
  },
  {
    id: 'water-rain',
    name: '물 자원 (빗물·생활용수)',
    subtitle: '빗물 저금통 · 쌀뜨물 · 양치컵',
    category: 'everyday',
    categoryLabel: '생활 속 절약·재사용',
    sourceLabel: '초등 5학년 과학 교과서 연계',
    strategies: ['재사용', '줄이기'],
    keywords: ['물', '빗물', '빗물 저금통', '쌀뜨물', '화단', '청소', '식물', '양치컵', '절약', '중수도'],
    summary:
      '하늘에서 내리는 빗물을 빗물 저금통에 모으거나, 쌀을 씻은 물과 한번 쓴 물을 모아 화단에 주고 청소하는 데 다시 사용해요.',
    howToSeparate:
      '학교나 집 지붕에서 내려오는 빗물을 거름망이 있는 물통(빗물 저금통)에 모으고, 양치할 때는 컵에 물을 받아 써요.',
    rebornProducts: ['학교 텃밭·화단 물주기', '운동장·베란다 청소용 물', '건물 화장실 변기 물(중수도)', '쌀뜨물 설거지·화분 영양수'],
    funFact:
      '양치질할 때 수도꼭지를 틀어 놓으면 약 6L의 물이 흐르지만, 양치컵을 쓰면 0.6L만으로 충분해 물을 10분의 1로 아낄 수 있어요!',
    notebookDraft: {
      target: '빗물이나 쌀뜨물 같은 물 자원',
      method: '빗물 저금통이나 대야에 모아 두었다가',
      outcome: '화단에 물을 주거나 청소하고 화장실 물로 다시 사용한다',
      fullSentence:
        '빗물 저금통에 빗물을 모으거나 쌀뜨물을 모아 화단에 물을 주거나 청소하는 데 다시 사용한다.',
    },
    energyLimitNote:
      '우리가 쓰는 수돗물을 깨끗하게 정수하고 집까지 보내는 데에도 많은 전기와 비용이 들어요. 물 낭비를 줄이는 것이 중요해요.',
    accentHex: '#0369A1',
    steps: [
      {
        stepNumber: 1,
        title: '꼭 필요한 만큼만 물 사용하기',
        shortLabel: '물 아껴 쓰기',
        description:
          '양치컵을 쓰고, 비누칠하는 동안 수도꼭지를 잠그며, 설거지할 때 물을 받아서 씻으면 버려지는 물을 크게 줄여요.',
        keyAction: '재사용보다 먼저 필요한 만큼만 쓰는 습관이 가장 효과적이에요.',
        visualType: 'reduce',
      },
      {
        stepNumber: 2,
        title: '빗물과 한번 쓴 물 깨끗이 모으기',
        shortLabel: '빗물 · 생활수 모으기',
        description:
          '지붕 빗물받이에 빗물 저금통을 연결해 빗물을 저장하거나, 채소·쌀을 헹군 물을 대야에 받아 모아요.',
        keyAction: '큰 건물에서는 ‘중수도’ 시설로 한번 쓴 물을 걸러 모아 두어요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '나뭇잎과 흙 거르기',
        shortLabel: '간단한 여과',
        description:
          '거름망이나 모래 필터를 통과시켜 빗물 속 나뭇잎이나 흙먼지를 걸러내면 쓰기 좋은 맑은 물이 돼요.',
        keyAction: '마시는 물은 아니지만 청소와 식물 기르기에 딱 좋아요.',
        visualType: 'wash',
      },
      {
        stepNumber: 4,
        title: '식물 기르기와 청소에 다시 이용하기',
        shortLabel: '생활 속 재사용',
        description:
          '모아 둔 빗물과 쌀뜨물로 학교 텃밭과 화분에 물을 주고, 마당을 청소하거나 건물 화장실 물로 다시 사용해요.',
        keyAction: '가뭄을 대비하고 수돗물 사용량을 크게 줄일 수 있어요.',
        visualType: 'reuse',
      },
    ],
  },
  {
    id: 'sharing-reuse',
    name: '옷 · 책 · 장난감 (수리와 나눔)',
    subtitle: '아나바다 장터 · 고쳐 쓰기 · 도서관',
    category: 'everyday',
    categoryLabel: '생활 속 절약·재사용',
    sourceLabel: '초등 5학년 과학 교과서 105쪽 연계',
    strategies: ['재사용', '줄이기'],
    keywords: ['옷', '의류', '책', '장난감', '고치기', '수리', '나눔', '아나바다', '중고', '장터', '재사용', '다회용'],
    summary:
      '작아진 옷이나 다 읽은 책, 고장 난 물건을 바로 버리지 않고 고쳐 쓰거나 필요한 친구와 나누어 쓰면 새 자원을 쓰지 않고도 오래 이용할 수 있어요.',
    howToSeparate:
      '깨끗이 세탁한 옷은 의류 수거함이나 나눔 장터에 내놓고, 단추가 떨어지거나 살짝 고장 난 물건은 수리해서 다시 써요.',
    rebornProducts: ['친구·동생이 물려 입는 옷', '나눔 장터·중고 도서', '고쳐 쓰는 학용품·자전거', '천 가방·리폼 소품'],
    funFact:
      '새 면 티셔츠 1벌을 만들려면 물 약 2,700L가 필요해요. 옷 한 벌만 물려 입어도 어마어마한 물과 에너지를 아낄 수 있어요!',
    notebookDraft: {
      target: '작아진 옷이나 안 쓰는 책·장난감',
      method: '버리지 않고 고쳐 쓰거나 나눔 장터에서 다른 사람과 바꾸어',
      outcome: '필요한 사람이 다시 사용하여 자원을 아낀다',
      fullSentence:
        '버리는 물건 중 사용할 수 있는 옷이나 책, 장난감은 고쳐 쓰거나 다른 사람과 나누어 재사용한다.',
    },
    energyLimitNote:
      '새 물건을 공장에서 찍어내는 과정에 가장 많은 자원과 에너지가 쓰여요. 꼭 필요한 물건만 사고 오래 쓰는 것이 최고의 자원 보호예요.',
    accentHex: '#D97706',
    steps: [
      {
        stepNumber: 1,
        title: '사기 전에 꼭 필요한지 먼저 생각하기',
        shortLabel: '불필요한 소비 줄이기',
        description:
          '새 학용품이나 옷을 사기 전에 집에 비슷한 물건이 있는지 살펴보고, 꼭 필요한 만큼만 구매해요.',
        keyAction: '교과서 핵심! 재사용·재활용보다 먼저 소비를 줄이는 것이 중요해요.',
        visualType: 'reduce',
      },
      {
        stepNumber: 2,
        title: '고장 난 물건 수리하고 보살피기',
        shortLabel: '고쳐 쓰기',
        description:
          '단추가 떨어진 옷은 꿰매고, 바퀴가 헐거운 자전거는 고쳐서 물건의 수명을 길게 늘려요.',
        keyAction: '작은 수리만으로 새 제품을 사는 것과 같은 효과를 얻어요.',
        visualType: 'reuse',
      },
      {
        stepNumber: 3,
        title: '나눔 장터·도서관에서 함께 나누기',
        shortLabel: '바꿔 쓰기 · 나눔',
        description:
          '나에게는 작아졌지만 여전히 깨끗한 옷, 다 읽은 책, 장난감은 학교 알뜰 장터나 동네 나눔터에서 필요한 사람과 바꿔 써요.',
        keyAction: '도서관에서 책을 빌려 보는 것도 훌륭한 자원 공유예요.',
        visualType: 'collect',
      },
      {
        stepNumber: 4,
        title: '자원과 에너지 낭비 없는 생활 실천',
        shortLabel: '자원 절약 완성',
        description:
          '공장에서 새 물건을 만들고 버릴 때 생기는 쓰레기와 오염 물질을 처음부터 줄여 지구를 건강하게 지켜요.',
        keyAction: '일회용품 대신 다회용 컵·장바구니를 쓰는 습관과 함께 실천해요.',
        visualType: 'product',
      },
    ],
  },
  {
    id: 'food-oil-resource',
    name: '음식물 쓰레기 · 폐식용유',
    subtitle: '퇴비 · 사료 · 바이오가스 · 친환경 비누',
    category: 'everyday',
    categoryLabel: '생활 속 절약·재사용',
    sourceLabel: '환경부 자원순환 정보 연계',
    strategies: ['재활용', '줄이기'],
    keywords: [
      '음식물',
      '음식물 쓰레기',
      '퇴비',
      '사료',
      '바이오가스',
      '폐식용유',
      '비누',
      '바이오디젤',
      '에너지',
      '전기',
    ],
    summary:
      '남긴 음식물은 물기를 빼서 모으면 농작물을 키우는 퇴비·사료나 전기 에너지(바이오가스)가 되고, 다 쓴 식용유는 비누와 친환경 연료로 바뀌어요.',
    howToSeparate:
      '음식물은 먹을 만큼만 덜어 남기지 않고, 남은 음식물은 뼈·껍질·비닐을 빼고 물기를 꽉 짜서 전용 수거함에 넣어요. 폐식용유는 전용 수거통에 부어요.',
    rebornProducts: ['농작물을 키우는 친환경 퇴비', '가축용 사료', '전기·난방용 바이오가스', '빨래비누·바이오디젤 연료'],
    funFact:
      '폐식용유 한 컵을 하수구에 그냥 버리면, 그 물을 다시 깨끗하게 만드는 데 맑은 물이 수만 배나 필요해요. 꼭 따로 모아야 해요!',
    notebookDraft: {
      target: '음식물 쓰레기와 폐식용유',
      method: '이물질과 물기를 빼서 따로 분리배출한 뒤 가공하여',
      outcome: '퇴비나 사료, 바이오가스 에너지, 친환경 비누와 연료로 만든다',
      fullSentence:
        '음식물 쓰레기를 분리배출해 퇴비나 바이오가스로 만들고, 폐식용유는 모아 친환경 비누나 연료로 재활용한다.',
    },
    energyLimitNote:
      '음식물 쓰레기를 처리하는 과정에서도 악취와 온실가스가 나와요. 급식이나 식사 때 먹을 만큼만 덜어 남기지 않는 것이 가장 좋아요.',
    accentHex: '#B45309',
    steps: [
      {
        stepNumber: 1,
        title: '먹을 만큼만 덜고, 물기·이물질 제거',
        shortLabel: '남기지 않고 분리',
        description:
          '음식을 남기지 않는 것이 최우선이에요. 어쩔 수 없이 생긴 음식물 쓰레기는 뼈·조개껍질·이쑤시개를 빼고 물기를 줄여 배출해요.',
        keyAction: '동물이 먹을 수 없는 딱딱한 껍질과 뼈는 일반 쓰레기예요.',
        visualType: 'sort',
      },
      {
        stepNumber: 2,
        title: '전용 차량으로 자원화 시설로 이동',
        shortLabel: '전용 수거',
        description:
          '음식물 쓰레기와 폐식용유는 각각 전용 수거통에 모여 자원화 처리 공장으로 안전하게 운반돼요.',
        keyAction: '폐식용유를 하수구에 버리지 않으면 하천 오염을 막을 수 있어요.',
        visualType: 'collect',
      },
      {
        stepNumber: 3,
        title: '발효·건조하거나 정제하기',
        shortLabel: '발효 · 정제 가공',
        description:
          '음식물은 잘게 부수어 발효시키면 거름(퇴비)과 메탄가스(바이오가스)가 나오고, 폐식용유는 불순물을 걸러 깨끗한 기름으로 정제해요.',
        keyAction: '미생물의 힘으로 음식물에서 에너지가 만들어져요.',
        visualType: 'energy',
      },
      {
        stepNumber: 4,
        title: '퇴비, 바이오가스, 비누·연료로 탄생',
        shortLabel: '퇴비 · 에너지 재탄생',
        description:
          '완성된 퇴비는 밭에 뿌려 농작물을 기르고, 바이오가스는 전기와 난방 에너지로, 정제한 폐식용유는 빨래비누와 자동차 연료로 써요.',
        keyAction: '버려질 뻔한 자원이 농업과 에너지로 다시 순환해요.',
        visualType: 'product',
      },
    ],
  },
];

export interface QuickQuizQuestion {
  id: string;
  itemTitle: string;
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const QUICK_QUIZZES: QuickQuizQuestion[] = [
  {
    id: 'q1',
    itemTitle: '투명 페트병의 변신',
    question:
      '라벨을 떼고 깨끗이 분리배출한 투명 페트병을 잘게 부수고 녹여 실(섬유)로 뽑아내면 주로 어떤 물건이 될까요?',
    options: [
      {
        id: 'a',
        label: '두루마리 화장지와 키친타월',
        isCorrect: false,
        explanation: '화장지와 키친타월은 고급 천연 펄프가 들어 있는 종이팩(우유팩)을 재활용해 만들어요.',
      },
      {
        id: 'b',
        label: '티셔츠, 운동복, 신발, 가방',
        isCorrect: true,
        explanation: '맞아요! 깨끗한 투명 페트병은 재생 펠릿과 실(섬유)로 바뀌어 옷, 신발, 가방으로 재탄생해요.',
      },
      {
        id: 'c',
        label: '자동차 금속 부품과 새 철 캔',
        isCorrect: false,
        explanation: '금속 부품은 철 캔이나 알루미늄 캔 같은 금속 자원을 녹여서 만들어요.',
      },
    ],
  },
  {
    id: 'q2',
    itemTitle: '섞여 있는 철 캔과 알루미늄 캔 분리하기',
    question:
      '선별장에 섞여서 들어온 철 캔과 알루미늄 캔을 빠르고 정확하게 분리하려면 어떤 성질을 이용할까요?',
    options: [
      {
        id: 'a',
        label: '물에 뜨고 가라앉는 성질을 이용한다',
        isCorrect: false,
        explanation: '철과 알루미늄은 모두 물에 가라앉아 물로는 나누기 어려워요.',
      },
      {
        id: 'b',
        label: '철 캔은 자석에 붙고 알루미늄 캔은 붙지 않는 성질을 이용한다',
        isCorrect: true,
        explanation: '정답이에요! 자력 선별기(자석)를 통과시키면 철 캔만 자석에 달라붙어 깔끔하게 분리돼요.',
      },
      {
        id: 'c',
        label: '바람을 세게 불어 날아가는 정도로 나눈다',
        isCorrect: false,
        explanation: '바람(풍력 선별)은 주로 가벼운 비닐류를 골라낼 때 사용해요.',
      },
    ],
  },
  {
    id: 'q3',
    itemTitle: '종이팩 올바르게 배출하기',
    question:
      '다 마신 우유팩(종이팩)이 부드러운 화장지로 잘 재활용되려면 어떻게 배출해야 할까요?',
    options: [
      {
        id: 'a',
        label: '신문지나 택배 상자와 똑같은 종이니까 함께 묶어 버린다',
        isCorrect: false,
        explanation: '종이팩은 안쪽에 비닐 코팅이 되어 있어 일반 종이와 섞이면 재활용이 잘 안 돼요.',
      },
      {
        id: 'b',
        label: '물로 헹구고 펼쳐서 말린 뒤 종이팩 전용 수거함에 따로 넣는다',
        isCorrect: true,
        explanation: '정확해요! 종이팩만 따로 모아야 고급 천연 펄프를 안전하게 뽑아내 화장지로 만들 수 있어요.',
      },
      {
        id: 'c',
        label: '우유가 조금 남아 있어도 뚜껑만 잘 닫아서 버린다',
        isCorrect: false,
        explanation: '남은 우유가 상하면 다른 종이팩까지 오염되어 재활용할 수 없게 돼요.',
      },
    ],
  },
  {
    id: 'q4',
    itemTitle: '생각 톡 — 자원 재활용의 한계와 가장 중요한 실천',
    question:
      '자원을 재사용하고 재활용하는 데도 한계가 있기 때문에, 그보다 앞서 우리가 가장 중요하게 실천해야 할 일은 무엇일까요?',
    options: [
      {
        id: 'a',
        label: '일회용품을 많이 써도 분리배출만 열심히 하면 된다',
        isCorrect: false,
        explanation: '재활용 과정에도 자원과 에너지가 쓰이고 오염 물질이 발생하므로 일회용품은 줄여야 해요.',
      },
      {
        id: 'b',
        label: '불필요한 소비를 하지 않고 꼭 필요한 만큼만 사용한다',
        isCorrect: true,
        explanation: '맞아요! 교과서 105쪽 핵심처럼 재사용·재활용에 앞서 자원을 필요한 만큼만 사용하는 것이 가장 중요해요.',
      },
      {
        id: 'c',
        label: '유리병은 무조건 깨뜨려서 버려야 부피가 줄어든다',
        isCorrect: false,
        explanation: '유리병은 깨지지 않게 배출해야 세척해 재사용하거나 안전하게 재활용할 수 있어요.',
      },
    ],
  },
];
