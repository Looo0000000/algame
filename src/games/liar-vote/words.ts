export interface WordPair {
  category: string;
  word: string;
  liarWord: string;
}

export const CATEGORIES = [
  '음식', '동물', '장소', '직업', '스포츠',
  '영화', '음료', '나라', '과일', '브랜드',
  '악기', '탈것', '게임', '과목', 'TV프로그램',
  '가수/밴드', '취미', '패션', '가전제품', '캐릭터',
  '앱/SNS', '여행지', '운동', '간식', '유튜버',
  '웹툰/만화', '노래', '요리', '신발', '놀이공원',
] as const;

export type Category = typeof CATEGORIES[number];

export function getWordPairsByCategory(category: Category | '전체'): WordPair[] {
  if (category === '전체') return WORD_PAIRS;
  return WORD_PAIRS.filter(wp => wp.category === category);
}

export const WORD_PAIRS: WordPair[] = [
  // 음식 (Food)
  { category: '음식', word: '김치찌개', liarWord: '된장찌개' },
  { category: '음식', word: '떡볶이', liarWord: '라볶이' },
  { category: '음식', word: '치킨', liarWord: '피자' },
  { category: '음식', word: '삼겹살', liarWord: '소고기' },
  { category: '음식', word: '짜장면', liarWord: '짬뽕' },
  { category: '음식', word: '초밥', liarWord: '사시미' },
  { category: '음식', word: '비빔밥', liarWord: '볶음밥' },
  { category: '음식', word: '라면', liarWord: '우동' },
  { category: '음식', word: '햄버거', liarWord: '샌드위치' },
  { category: '음식', word: '족발', liarWord: '보쌈' },

  // 동물 (Animals)
  { category: '동물', word: '고양이', liarWord: '강아지' },
  { category: '동물', word: '사자', liarWord: '호랑이' },
  { category: '동물', word: '독수리', liarWord: '매' },
  { category: '동물', word: '돌고래', liarWord: '상어' },
  { category: '동물', word: '판다', liarWord: '곰' },
  { category: '동물', word: '펭귄', liarWord: '북극곰' },
  { category: '동물', word: '토끼', liarWord: '햄스터' },
  { category: '동물', word: '코끼리', liarWord: '하마' },

  // 장소 (Places)
  { category: '장소', word: '편의점', liarWord: '마트' },
  { category: '장소', word: '학교', liarWord: '학원' },
  { category: '장소', word: '카페', liarWord: '레스토랑' },
  { category: '장소', word: '수영장', liarWord: '워터파크' },
  { category: '장소', word: '노래방', liarWord: 'PC방' },
  { category: '장소', word: '도서관', liarWord: '서점' },
  { category: '장소', word: '공항', liarWord: '기차역' },
  { category: '장소', word: '놀이터', liarWord: '공원' },

  // 직업 (Jobs)
  { category: '직업', word: '의사', liarWord: '간호사' },
  { category: '직업', word: '경찰', liarWord: '소방관' },
  { category: '직업', word: '선생님', liarWord: '교수' },
  { category: '직업', word: '요리사', liarWord: '제빵사' },
  { category: '직업', word: '변호사', liarWord: '판사' },
  { category: '직업', word: '가수', liarWord: '배우' },
  { category: '직업', word: '프로그래머', liarWord: '디자이너' },
  { category: '직업', word: '유튜버', liarWord: '스트리머' },

  // 스포츠 (Sports)
  { category: '스포츠', word: '축구', liarWord: '야구' },
  { category: '스포츠', word: '농구', liarWord: '배구' },
  { category: '스포츠', word: '테니스', liarWord: '배드민턴' },
  { category: '스포츠', word: '수영', liarWord: '다이빙' },
  { category: '스포츠', word: '골프', liarWord: '볼링' },
  { category: '스포츠', word: '스키', liarWord: '스노보드' },

  // 영화 (Movies)
  { category: '영화', word: '어벤져스', liarWord: '저스티스리그' },
  { category: '영화', word: '기생충', liarWord: '옥자' },
  { category: '영화', word: '겨울왕국', liarWord: '모아나' },
  { category: '영화', word: '인터스텔라', liarWord: '그래비티' },
  { category: '영화', word: '해리포터', liarWord: '반지의 제왕' },
  { category: '영화', word: '타이타닉', liarWord: '노트북' },
  { category: '영화', word: '범죄도시', liarWord: '신세계' },

  // 음료 (Drinks)
  { category: '음료', word: '소주', liarWord: '맥주' },
  { category: '음료', word: '커피', liarWord: '녹차' },
  { category: '음료', word: '콜라', liarWord: '사이다' },
  { category: '음료', word: '와인', liarWord: '샴페인' },
  { category: '음료', word: '밀크쉐이크', liarWord: '스무디' },
  { category: '음료', word: '막걸리', liarWord: '동동주' },

  // 나라 (Countries)
  { category: '나라', word: '일본', liarWord: '중국' },
  { category: '나라', word: '미국', liarWord: '영국' },
  { category: '나라', word: '프랑스', liarWord: '이탈리아' },
  { category: '나라', word: '호주', liarWord: '뉴질랜드' },
  { category: '나라', word: '브라질', liarWord: '아르헨티나' },
  { category: '나라', word: '태국', liarWord: '베트남' },
  { category: '나라', word: '독일', liarWord: '스페인' },

  // 과일 (Fruits)
  { category: '과일', word: '사과', liarWord: '배' },
  { category: '과일', word: '바나나', liarWord: '파인애플' },
  { category: '과일', word: '수박', liarWord: '멜론' },
  { category: '과일', word: '딸기', liarWord: '체리' },
  { category: '과일', word: '포도', liarWord: '블루베리' },
  { category: '과일', word: '망고', liarWord: '파파야' },
  { category: '과일', word: '복숭아', liarWord: '자두' },

  // 브랜드 (Brands)
  { category: '브랜드', word: '나이키', liarWord: '아디다스' },
  { category: '브랜드', word: '삼성', liarWord: '애플' },
  { category: '브랜드', word: '스타벅스', liarWord: '투썸플레이스' },
  { category: '브랜드', word: '맥도날드', liarWord: '버거킹' },
  { category: '브랜드', word: '넷플릭스', liarWord: '디즈니플러스' },
  { category: '브랜드', word: '쿠팡', liarWord: '네이버' },

  // 악기 (Instruments)
  { category: '악기', word: '피아노', liarWord: '키보드' },
  { category: '악기', word: '기타', liarWord: '베이스' },
  { category: '악기', word: '드럼', liarWord: '탬버린' },
  { category: '악기', word: '바이올린', liarWord: '첼로' },
  { category: '악기', word: '플루트', liarWord: '클라리넷' },
  { category: '악기', word: '트럼펫', liarWord: '색소폰' },

  // 탈것 (Vehicles)
  { category: '탈것', word: '비행기', liarWord: '헬리콥터' },
  { category: '탈것', word: '자전거', liarWord: '킥보드' },
  { category: '탈것', word: '지하철', liarWord: '버스' },
  { category: '탈것', word: '택시', liarWord: '우버' },
  { category: '탈것', word: '요트', liarWord: '카누' },
  { category: '탈것', word: '오토바이', liarWord: '스쿠터' },

  // 게임 (Games)
  { category: '게임', word: '롤(LoL)', liarWord: '도타' },
  { category: '게임', word: '마인크래프트', liarWord: '테라리아' },
  { category: '게임', word: '배틀그라운드', liarWord: '포트나이트' },
  { category: '게임', word: '피파', liarWord: 'NBA 2K' },
  { category: '게임', word: '젤다', liarWord: '엘든링' },
  { category: '게임', word: '메이플스토리', liarWord: '던전앤파이터' },
  { category: '게임', word: '발로란트', liarWord: '오버워치' },

  // 과목 (Subjects)
  { category: '과목', word: '수학', liarWord: '과학' },
  { category: '과목', word: '영어', liarWord: '국어' },
  { category: '과목', word: '역사', liarWord: '지리' },
  { category: '과목', word: '체육', liarWord: '음악' },
  { category: '과목', word: '물리', liarWord: '화학' },
  { category: '과목', word: '미술', liarWord: '기술' },

  // TV프로그램 (TV Shows)
  { category: 'TV프로그램', word: '런닝맨', liarWord: '무한도전' },
  { category: 'TV프로그램', word: '나혼자산다', liarWord: '전지적참견시점' },
  { category: 'TV프로그램', word: '놀면뭐하니', liarWord: '신서유기' },
  { category: 'TV프로그램', word: '오징어게임', liarWord: '종이의집' },
  { category: 'TV프로그램', word: '응답하라1988', liarWord: '슬기로운의사생활' },
  { category: 'TV프로그램', word: '더글로리', liarWord: '이상한변호사우영우' },

  // 가수/밴드 (Artists)
  { category: '가수/밴드', word: '아이유', liarWord: '태연' },
  { category: '가수/밴드', word: 'BTS', liarWord: 'EXO' },
  { category: '가수/밴드', word: '뉴진스', liarWord: '르세라핌' },
  { category: '가수/밴드', word: '블랙핑크', liarWord: '트와이스' },
  { category: '가수/밴드', word: '임영웅', liarWord: '이찬원' },
  { category: '가수/밴드', word: '에미넴', liarWord: '드레이크' },
  { category: '가수/밴드', word: '아이브', liarWord: '에스파' },

  // 취미 (Hobbies)
  { category: '취미', word: '등산', liarWord: '캠핑' },
  { category: '취미', word: '독서', liarWord: '영화감상' },
  { category: '취미', word: '요가', liarWord: '필라테스' },
  { category: '취미', word: '낚시', liarWord: '서핑' },
  { category: '취미', word: '사진촬영', liarWord: '영상편집' },
  { category: '취미', word: '보드게임', liarWord: '퍼즐' },

  // 패션 (Fashion)
  { category: '패션', word: '후드티', liarWord: '맨투맨' },
  { category: '패션', word: '청바지', liarWord: '슬랙스' },
  { category: '패션', word: '원피스', liarWord: '투피스' },
  { category: '패션', word: '패딩', liarWord: '코트' },
  { category: '패션', word: '모자', liarWord: '비니' },
  { category: '패션', word: '선글라스', liarWord: '안경' },

  // 가전제품 (Electronics)
  { category: '가전제품', word: '에어컨', liarWord: '선풍기' },
  { category: '가전제품', word: '세탁기', liarWord: '건조기' },
  { category: '가전제품', word: '냉장고', liarWord: '김치냉장고' },
  { category: '가전제품', word: '전자레인지', liarWord: '오븐' },
  { category: '가전제품', word: '로봇청소기', liarWord: '공기청정기' },
  { category: '가전제품', word: '에어프라이어', liarWord: '토스터' },

  // 캐릭터 (Characters)
  { category: '캐릭터', word: '피카츄', liarWord: '라이츄' },
  { category: '캐릭터', word: '짱구', liarWord: '도라에몽' },
  { category: '캐릭터', word: '스파이더맨', liarWord: '배트맨' },
  { category: '캐릭터', word: '루피', liarWord: '나루토' },
  { category: '캐릭터', word: '뽀로로', liarWord: '핑크퐁' },
  { category: '캐릭터', word: '마리오', liarWord: '소닉' },

  // 앱/SNS (Apps)
  { category: '앱/SNS', word: '인스타그램', liarWord: '틱톡' },
  { category: '앱/SNS', word: '카카오톡', liarWord: '라인' },
  { category: '앱/SNS', word: '유튜브', liarWord: '트위치' },
  { category: '앱/SNS', word: '트위터(X)', liarWord: '쓰레드' },
  { category: '앱/SNS', word: '배달의민족', liarWord: '쿠팡이츠' },
  { category: '앱/SNS', word: '당근마켓', liarWord: '번개장터' },

  // 여행지 (Travel destinations)
  { category: '여행지', word: '제주도', liarWord: '부산' },
  { category: '여행지', word: '파리', liarWord: '런던' },
  { category: '여행지', word: '도쿄', liarWord: '오사카' },
  { category: '여행지', word: '하와이', liarWord: '괌' },
  { category: '여행지', word: '방콕', liarWord: '발리' },
  { category: '여행지', word: '뉴욕', liarWord: 'LA' },

  // 운동 (Exercise)
  { category: '운동', word: '푸쉬업', liarWord: '플랭크' },
  { category: '운동', word: '스쿼트', liarWord: '런지' },
  { category: '운동', word: '줄넘기', liarWord: '러닝' },
  { category: '운동', word: '턱걸이', liarWord: '딥스' },
  { category: '운동', word: '벤치프레스', liarWord: '데드리프트' },
  { category: '운동', word: '자전거타기', liarWord: '인라인' },

  // 간식 (Snacks)
  { category: '간식', word: '새우깡', liarWord: '감자깡' },
  { category: '간식', word: '초코파이', liarWord: '오예스' },
  { category: '간식', word: '빼빼로', liarWord: '포키' },
  { category: '간식', word: '츄러스', liarWord: '도넛' },
  { category: '간식', word: '팝콘', liarWord: '나초' },
  { category: '간식', word: '붕어빵', liarWord: '호떡' },

  // 유튜버 (YouTubers)
  { category: '유튜버', word: '침착맨', liarWord: '풍월량' },
  { category: '유튜버', word: '쯔양', liarWord: '히밥' },
  { category: '유튜버', word: '빠니보틀', liarWord: '곽튜브' },
  { category: '유튜버', word: '이무이', liarWord: '김블루' },
  { category: '유튜버', word: '우왁굳', liarWord: '풍월량' },
  { category: '유튜버', word: '보겸', liarWord: '도티' },

  // 웹툰/만화 (Webtoons/Comics)
  { category: '웹툰/만화', word: '원피스', liarWord: '나루토' },
  { category: '웹툰/만화', word: '슬램덩크', liarWord: '쿠로코의 농구' },
  { category: '웹툰/만화', word: '외모지상주의', liarWord: '싸움독학' },
  { category: '웹툰/만화', word: '주술회전', liarWord: '귀멸의 칼날' },
  { category: '웹툰/만화', word: '나 혼자만 레벨업', liarWord: '전지적 독자 시점' },
  { category: '웹툰/만화', word: '드래곤볼', liarWord: '헌터x헌터' },

  // 노래 (Songs)
  { category: '노래', word: 'Dynamite', liarWord: 'Butter' },
  { category: '노래', word: 'Super Shy', liarWord: 'Attention' },
  { category: '노래', word: '좋은 날', liarWord: '밤편지' },
  { category: '노래', word: 'Love Dive', liarWord: 'After Like' },
  { category: '노래', word: '소주 한 잔', liarWord: '야생화' },
  { category: '노래', word: 'Hype Boy', liarWord: 'Ditto' },

  // 요리 (Cooking methods/dishes)
  { category: '요리', word: '볶음밥', liarWord: '덮밥' },
  { category: '요리', word: '김밥', liarWord: '주먹밥' },
  { category: '요리', word: '파스타', liarWord: '리조또' },
  { category: '요리', word: '찜닭', liarWord: '닭볶음탕' },
  { category: '요리', word: '타코', liarWord: '부리또' },
  { category: '요리', word: '카레', liarWord: '스튜' },

  // 신발 (Shoes)
  { category: '신발', word: '에어포스', liarWord: '에어맥스' },
  { category: '신발', word: '컨버스', liarWord: '반스' },
  { category: '신발', word: '슬리퍼', liarWord: '샌들' },
  { category: '신발', word: '부츠', liarWord: '로퍼' },
  { category: '신발', word: '뉴발란스', liarWord: '아식스' },
  { category: '신발', word: '크록스', liarWord: '조리' },

  // 놀이공원 (Amusement/Entertainment)
  { category: '놀이공원', word: '롤러코스터', liarWord: '바이킹' },
  { category: '놀이공원', word: '범퍼카', liarWord: '회전목마' },
  { category: '놀이공원', word: '자이로드롭', liarWord: '번지점프' },
  { category: '놀이공원', word: '에버랜드', liarWord: '롯데월드' },
  { category: '놀이공원', word: '귀신의집', liarWord: '미로' },
  { category: '놀이공원', word: '대관람차', liarWord: '열기구' },
];
