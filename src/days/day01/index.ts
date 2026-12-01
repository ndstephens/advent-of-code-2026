import { lines } from '../../utils/input.ts';

function multiplyTopThreeIds(input: string, order: 'ASC' | 'DEC'): number {
  const arrOfIds = lines(input);

  const numOfEachId = arrOfIds.reduce<Record<string, number>>((acc, cur) => {
    const numIds = acc[cur] ?? 0;
    acc[cur] = numIds + 1;
    return acc;
  }, {});

  const sortedId = Object.entries(numOfEachId).sort((a, b) =>
    order === 'ASC' ? a[1] - b[1] : b[1] - a[1],
  );

  const firstThreeIds = sortedId.slice(0, 3).map((group) => Number(group[0]));

  let totalSum = 1;

  firstThreeIds.forEach((id) => {
    totalSum = totalSum * id;
  });

  return totalSum;
}

export function part1(input: string): number | string {
  return multiplyTopThreeIds(input, 'DEC');
}

export function part2(input: string): number | string {
  return multiplyTopThreeIds(input, 'ASC');
}
