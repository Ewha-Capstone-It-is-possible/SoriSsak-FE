import { useEffect, useRef } from "react";
import { Animated, Easing, View } from "react-native";

type LoadingDotsProps = {
  size?: number;
  containerClassName?: string;
};

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

const DOT_COUNT = 4;

const LoadingDots = ({
  size = 56,
  containerClassName,
}: LoadingDotsProps) => {
  const progress = useRef(new Animated.Value(0)).current;
  const dotSize = Math.max(8, Math.round(size * 0.16));
  const travelDistance = Math.max(6, Math.round(size * 0.14));
  const gap = Math.max(6, Math.round(size * 0.08));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 1100,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    animation.start();

    return () => {
      animation.stop();
      progress.setValue(0);
    };
  }, [progress]);

  return (
    <View
      className={joinClasses(
        "items-center justify-center overflow-hidden",
        containerClassName,
      )}
      style={{ height: size, width: size }}
    >
      <View
        className="flex-row items-center justify-center"
        style={{ gap }}
      >
        {Array.from({ length: DOT_COUNT }).map((_, index) => {
          const start = index * 0.12;
          const peak = Math.min(start + 0.18, 0.95);
          const end = Math.min(start + 0.36, 1);
          const translateY = progress.interpolate({
            inputRange: [0, start, peak, end, 1],
            outputRange: [0, 0, -travelDistance, 0, 0],
            extrapolate: "clamp",
          });
          const opacity = progress.interpolate({
            inputRange: [0, start, peak, end, 1],
            outputRange: [0.35, 0.35, 1, 0.35, 0.35],
            extrapolate: "clamp",
          });

          return (
            <Animated.View
              className="rounded-full bg-yellow_3"
              key={`loading-dot-${index + 1}`}
              style={{
                height: dotSize,
                opacity,
                transform: [{ translateY }],
                width: dotSize,
              }}
            />
          );
        })}
      </View>
    </View>
  );
};

export default LoadingDots;
