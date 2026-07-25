import type { PropsWithChildren } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

const MotionPressable = Animated.createAnimatedComponent(Pressable);

export function AnimatedPressable({
  children,
  onPressIn,
  onPressOut,
  ...props
}: PropsWithChildren<PressableProps & { className?: string }>) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <MotionPressable
      {...props}
      onPressIn={(event) => {
        scale.value = withSpring(0.975, { damping: 16, stiffness: 260 });
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        scale.value = withSpring(1, { damping: 15, stiffness: 220 });
        onPressOut?.(event);
      }}
      style={[animatedStyle, props.style]}
    >
      {children}
    </MotionPressable>
  );
}
