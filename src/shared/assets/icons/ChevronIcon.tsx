import Svg, { Path } from "react-native-svg";

type ChevronIconProps = {
  direction?: "up" | "down" | "left" | "right";
  color?: string;
  size?: number;
};

const ROTATION_BY_DIRECTION = {
  down: "0deg",
  up: "180deg",
  left: "90deg",
  right: "-90deg",
} as const;

export function ChevronIcon({
  direction = "down",
  color = "#BFBFBF",
  size = 20,
}: ChevronIconProps) {
  return (
    <Svg
      fill="none"
      height={size}
      style={{
        transform: [{ rotate: ROTATION_BY_DIRECTION[direction] }],
      }}
      viewBox="0 0 20 20"
      width={size}
    >
      <Path
        d="M5 7.5L10 12.5L15 7.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
      />
    </Svg>
  );
}
