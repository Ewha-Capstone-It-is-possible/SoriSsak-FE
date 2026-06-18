import LottieView from "lottie-react-native";
import { View } from "react-native";

type LoadingDotsProps = {
  size?: number;
  containerClassName?: string;
};

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

const loadingDotsSource = require("../../assets/Loading Dots.json");

const LoadingDots = ({
  size = 56,
  containerClassName,
}: LoadingDotsProps) => {
  const containerHeight = size;
  const containerWidth = Math.round(size * 1.9);
  const animationHeight = Math.round(size * 2.4);
  const animationWidth = Math.round(size * 4.2);

  return (
    <View
      className={joinClasses(
        "items-center justify-center overflow-hidden",
        containerClassName,
      )}
      style={{ height: containerHeight, width: containerWidth }}
    >
      <LottieView
        autoPlay
        loop
        resizeMode="cover"
        source={loadingDotsSource}
        style={{ height: animationHeight, width: animationWidth }}
      />
    </View>
  );
};

export default LoadingDots;
