// 고정 공휴일 (MM-DD)
const FIXED_HOLIDAYS: Record<string, string> = {
  "01-01": "신정",
  "03-01": "삼일절",
  "05-05": "어린이날",
  "06-06": "현충일",
  "08-15": "광복절",
  "10-03": "개천절",
  "10-09": "한글날",
  "12-25": "크리스마스",
};

// 음력 기반 공휴일 (YYYY-MM-DD)
const LUNAR_HOLIDAYS: Record<string, string> = {
  // 2024
  "2024-02-09": "설날 연휴",
  "2024-02-10": "설날",
  "2024-02-11": "설날 연휴",
  "2024-02-12": "대체공휴일",
  "2024-05-15": "부처님오신날",
  "2024-09-16": "추석 연휴",
  "2024-09-17": "추석",
  "2024-09-18": "추석 연휴",

  // 2025
  "2025-01-28": "설날 연휴",
  "2025-01-29": "설날",
  "2025-01-30": "설날 연휴",
  "2025-05-05": "부처님오신날",
  "2025-10-05": "추석 연휴",
  "2025-10-06": "추석",
  "2025-10-07": "추석 연휴",
  "2025-10-08": "대체공휴일",

  // 2026
  "2026-02-17": "설날 연휴",
  "2026-02-18": "설날",
  "2026-02-19": "설날 연휴",
  "2026-05-24": "부처님오신날",
  "2026-09-24": "추석 연휴",
  "2026-09-25": "추석",
  "2026-09-26": "추석 연휴",
};

/**
 * 해당 날짜가 공휴일인지 반환 (공휴일 이름 or null)
 */
export const getHolidayName = (dateStr: string): string | null => {
  // YYYY-MM-DD 형식
  if (LUNAR_HOLIDAYS[dateStr]) return LUNAR_HOLIDAYS[dateStr];

  const mmdd = dateStr.slice(5); // MM-DD
  if (FIXED_HOLIDAYS[mmdd]) return FIXED_HOLIDAYS[mmdd];

  return null;
};

export const isHoliday = (dateStr: string): boolean => {
  return getHolidayName(dateStr) !== null;
};
