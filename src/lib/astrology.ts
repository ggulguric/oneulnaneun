/** 음력 설날 기준 — 설 이전 출생은 전년도 띠 */
const LUNAR_NEW_YEAR: Record<number, string> = {
  1990: "1990-01-27",
  1991: "1991-02-15",
  1992: "1992-02-04",
  1993: "1993-01-23",
  1994: "1994-02-10",
  1995: "1995-01-31",
  1996: "1996-02-19",
  1997: "1997-02-07",
  1998: "1998-01-28",
  1999: "1999-02-16",
  2000: "2000-02-05",
  2001: "2001-01-24",
  2002: "2002-02-12",
  2003: "2003-02-01",
  2004: "2004-01-22",
  2005: "2005-02-09",
  2006: "2006-01-29",
  2007: "2007-02-18",
  2008: "2008-02-07",
  2009: "2009-01-26",
  2010: "2010-02-14",
  2011: "2011-02-03",
  2012: "2012-01-23",
  2013: "2013-02-10",
  2014: "2014-01-31",
  2015: "2015-02-19",
  2016: "2016-02-08",
  2017: "2017-01-28",
  2018: "2018-02-16",
  2019: "2019-02-05",
  2020: "2020-01-25",
  2021: "2021-02-12",
  2022: "2022-02-01",
  2023: "2023-01-22",
  2024: "2024-02-10",
  2025: "2025-01-29",
  2026: "2026-02-17",
};

const ZODIAC_ANIMALS = [
  "쥐",
  "소",
  "호랑이",
  "토끼",
  "용",
  "뱀",
  "말",
  "양",
  "원숭이",
  "닭",
  "개",
  "돼지",
] as const;

const STAR_SIGNS: {
  name: string;
  start: [number, number];
  end: [number, number];
}[] = [
  { name: "염소자리", start: [12, 22], end: [1, 19] },
  { name: "물병자리", start: [1, 20], end: [2, 18] },
  { name: "물고기자리", start: [2, 19], end: [3, 20] },
  { name: "양자리", start: [3, 21], end: [4, 19] },
  { name: "황소자리", start: [4, 20], end: [5, 20] },
  { name: "쌍둥이자리", start: [5, 21], end: [6, 21] },
  { name: "게자리", start: [6, 22], end: [7, 22] },
  { name: "사자자리", start: [7, 23], end: [8, 22] },
  { name: "처녀자리", start: [8, 23], end: [9, 22] },
  { name: "천칭자리", start: [9, 23], end: [10, 22] },
  { name: "전갈자리", start: [10, 23], end: [11, 21] },
  { name: "사수자리", start: [11, 22], end: [12, 21] },
];

function parseDate(iso: string): { year: number; month: number; day: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return { year: y, month: m, day: d };
}

function isOnOrAfter(month: number, day: number, ref: [number, number]): boolean {
  return month > ref[0] || (month === ref[0] && day >= ref[1]);
}

function isOnOrBefore(month: number, day: number, ref: [number, number]): boolean {
  return month < ref[0] || (month === ref[0] && day <= ref[1]);
}

/** 12지 띠 (음력 설날 기준, 근사치) */
export function getZodiacAnimal(birthdate: string): string {
  const { year, month, day } = parseDate(birthdate);
  let zodiacYear = year;

  const lunarNewYear = LUNAR_NEW_YEAR[year];
  if (lunarNewYear) {
    const ln = parseDate(lunarNewYear);
    const beforeLunarNewYear =
      month < ln.month || (month === ln.month && day < ln.day);
    if (beforeLunarNewYear) zodiacYear = year - 1;
  } else if (month === 1 || (month === 2 && day < 5)) {
    zodiacYear = year - 1;
  }

  const index = ((zodiacYear - 1984) % 12 + 12) % 12;
  return ZODIAC_ANIMALS[index];
}

/** 서양 별자리 */
export function getStarSign(birthdate: string): string {
  const { month, day } = parseDate(birthdate);

  for (const sign of STAR_SIGNS) {
    const [sm] = sign.start;
    const [em] = sign.end;

    if (sm > em) {
      if (isOnOrAfter(month, day, sign.start) || isOnOrBefore(month, day, sign.end)) {
        return sign.name;
      }
    } else if (isOnOrAfter(month, day, sign.start) && isOnOrBefore(month, day, sign.end)) {
      return sign.name;
    }
  }

  return "염소자리";
}

const WEEKDAYS_KO = [
  "일요일",
  "월요일",
  "화요일",
  "수요일",
  "목요일",
  "금요일",
  "토요일",
] as const;

export type TodayInfo = {
  dateIso: string;
  dateLabel: string;
  weekday: string;
};

/** 한국 시간 기준 오늘 날짜·요일 */
export function getTodayInfo(now = new Date()): TodayInfo {
  const formatter = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  const parts = formatter.formatToParts(now);
  const year = parts.find((p) => p.type === "year")?.value ?? "";
  const month = parts.find((p) => p.type === "month")?.value ?? "";
  const day = parts.find((p) => p.type === "day")?.value ?? "";
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";

  const dateIso = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);

  return {
    dateIso,
    dateLabel: `${year}년 ${month} ${day}일`,
    weekday,
  };
}

export function getWeekdayKo(now = new Date()): string {
  const dayIndex = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Seoul" }),
  ).getDay();
  return WEEKDAYS_KO[dayIndex];
}
