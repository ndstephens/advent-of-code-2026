import { lines } from '../../utils/input.ts';

function multiplyThreeIdsByFrequency(
  input: string,
  order: 'ASC' | 'DESC',
): number {
  const arrOfIds = lines(input);

  const numOfEachId = arrOfIds.reduce<Record<string, number>>((acc, id) => {
    const numOfIds = acc[id] ?? 0;
    acc[id] = numOfIds + 1;
    return acc;
  }, {});

  const direction = order === 'ASC' ? 1 : -1;

  return Object.entries(numOfEachId)
    .sort(([, a], [, b]) => (a - b) * direction)
    .slice(0, 3)
    .reduce((acc, [id]) => acc * Number(id), 1);
}

export function part1(input: string): number {
  return multiplyThreeIdsByFrequency(input, 'DESC');
}

export function part2(input: string): number {
  return multiplyThreeIdsByFrequency(input, 'ASC');
}
