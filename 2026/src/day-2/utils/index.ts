const colors = "roygbv";
export function getDistance(currentPosition: number, target: string) {
  const currentColor = currentPosition % 6;
  const targetColor = colors.indexOf(target);

  return (targetColor - currentColor + 6) % 6 || 6;
}
