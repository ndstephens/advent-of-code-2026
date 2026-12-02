import { chars } from '../../utils/input.ts';

const wayPointColors = ['r', 'o', 'y', 'g', 'b', 'v'] as const;
type WayPointColor = (typeof wayPointColors)[number];

function findDistance(startColor: string, endColor: string): number {
  const startValue = wayPointColors.findIndex(
    (element) => element === startColor,
  );
  const endValue = wayPointColors.findIndex((element) => element === endColor);

  const wayPointColorsLength = wayPointColors.length;

  if (startValue === endValue) {
    return wayPointColorsLength;
  } else if (startValue < endValue) {
    return endValue - startValue;
  } else {
    return wayPointColorsLength - (startValue - endValue);
  }
}

function sumDistances(
  wayPointsList: WayPointColor[],
  startingColor: WayPointColor,
): number {
  let previousColor = startingColor;

  return wayPointsList.reduce((acc, color) => {
    const distance = findDistance(previousColor, color);
    previousColor = color;
    return acc + distance;
  }, 0);
}

export function part1(input: string): number {
  const rows = chars(input);
  return sumDistances(rows as WayPointColor[], 'r');
}

export function part2(input: string): number {
  const rows = chars(input);
  return 0;
}
