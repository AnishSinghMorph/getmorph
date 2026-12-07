"use client";
import { sitePath } from "../lib/site";

import { useEffect } from "react";
import Animated, {
  cancelAnimation,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

export default function InstallationCut({ src }: { src: string }) {
  const opacity = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }), [opacity]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      cancelAnimation(opacity);
      opacity.value = media.matches ? 0 : withTiming(0, { duration: 320 });
    };
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      cancelAnimation(opacity);
    };
  }, [opacity]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
        style,
      ]}
    >
      <img alt="" src={sitePath(src)} />
    </Animated.View>
  );
}
