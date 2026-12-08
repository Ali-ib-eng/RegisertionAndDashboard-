export type PageItem = number | 'dots-start' | 'dots-end';
export function getPageItems(current: number, total: number): PageItem[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 2) return [1, 2, 3, 'dots-end', total];
  if (current >= total - 1) return [1, 'dots-start', total - 2, total - 1, total];
  const items: PageItem[] = [1];
  const leftGap = current - 3;
  if (leftGap >= 2) items.push('dots-start');
  else if (leftGap === 1) items.push(2);

  items.push(current - 1, current, current + 1);

  const rightGap = total - current - 2;
  if (rightGap >= 2) items.push('dots-end');
  else if (rightGap === 1) items.push(total - 1);

  items.push(total);
  return items;
}