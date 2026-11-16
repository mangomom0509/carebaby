import { bandForAgeMonths, sleepGuideForBand } from './sleep-guide';

interface GuideEntry {
  max: number;
  text: string;
}

const DIET_GUIDE: GuideEntry[] = [
  { max: 5, text: '모유·분유만으로 충분한 시기예요. 이유식은 보통 만 4~6개월부터 시작을 고려해요.' },
  { max: 8, text: '미음·죽 형태의 초기 이유식 시기예요. 새 재료는 하나씩, 알레르기 반응을 살피며 시도해요.' },
  { max: 11, text: '다지거나 으깬 형태의 중기 이유식 시기예요. 하루 2~3회로 늘려가는 시기예요.' },
  { max: 15, text: '잘게 썬 진밥 형태의 후기 이유식 시기예요. 손으로 집어먹는 연습도 시작해볼 수 있어요.' },
  { max: 24, text: '가족식에 가까운 유아식으로 넘어가는 시기예요. 간은 최대한 싱겁게 유지해요.' },
  { max: 9999, text: '유아식이 자리잡는 시기예요. 다양한 식재료와 식감을 골고루 경험시켜 주세요.' },
];

function getGuide(list: GuideEntry[], months: number): string {
  for (const entry of list) {
    if (months <= entry.max) return entry.text;
  }
  return list[list.length - 1].text;
}

// Delegates to lib/sleep-guide.ts (the dedicated 월령별 수면 가이드 screen's data)
// so the two don't quietly drift out of sync with each other.
export function getSleepGuide(months: number): string {
  const guide = sleepGuideForBand(bandForAgeMonths(months));
  if (!guide) return '';
  return `하루 총 ${guide.totalSleepHours}, ${guide.napInfo}.`;
}

export function getDietGuide(months: number): string {
  return getGuide(DIET_GUIDE, months);
}
