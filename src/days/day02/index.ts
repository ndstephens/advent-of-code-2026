import { chars } from '../../utils/input.ts';

const waypointColors = ['r', 'o', 'y', 'g', 'b', 'v'] as const;
const reversedWaypointColors = [
  waypointColors[0],
  ...waypointColors.slice(1).reverse(),
];

type WaypointColor = (typeof waypointColors)[number];

//============================

function findDistance(
  startColor: WaypointColor,
  endColor: WaypointColor,
): number {
  const startValue = waypointColors.findIndex(
    (element) => element === startColor,
  );
  const endValue = waypointColors.findIndex((element) => element === endColor);

  const waypointColorsLength = waypointColors.length;

  if (startValue === endValue) {
    return waypointColorsLength;
  } else if (startValue < endValue) {
    return endValue - startValue;
  } else {
    return waypointColorsLength - (startValue - endValue);
  }
}

function sumDistances(
  waypointsList: WaypointColor[],
  startingColor: WaypointColor,
): number {
  let previousColor = startingColor;

  return waypointsList.reduce((acc, color) => {
    const distance = findDistance(previousColor, color);
    previousColor = color;
    return acc + distance;
  }, 0);
}

export function part1(input: string): number {
  const colors = chars(input);
  return sumDistances(colors as WaypointColor[], 'r');
}

//============================

function rearrangeWaypoints(waypointsList: WaypointColor[]) {
  // chose this method based on hypothetical efficiency on very long lists, but realistically could have just sorted
  const waypointColorTotals = waypointsList.reduce<
    Partial<Record<WaypointColor, number>>
  >((acc, color) => {
    const curCountOfColor = acc[color] ?? 0;
    acc[color] = curCountOfColor + 1;
    return acc;
  }, {});

  return reversedWaypointColors
    .map((color) => {
      const numOfColor = waypointColorTotals[color] ?? 0;
      return new Array<WaypointColor>(numOfColor).fill(color);
    })
    .flat();
}

export function part2(input: string): number {
  const colors = chars(input);
  const reorderedWaypoints = rearrangeWaypoints(colors as WaypointColor[]);
  return sumDistances(reorderedWaypoints, 'r');
}
