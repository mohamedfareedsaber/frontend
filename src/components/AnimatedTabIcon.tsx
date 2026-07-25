import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { AppIcon, type IconName } from '@/components/AppIcon';

export function AnimatedTabIcon({ name, focused }: { name: IconName; focused: boolean }) {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: withSpring(focused ? 1 : 0.9, {
          damping: 16,
          stiffness: 180,
        }),
      },
    ],
  }));

  return (
    <Animated.View
      className={`h-10 w-12 items-center justify-center rounded-2xl ${
        focused ? 'bg-primary-soft' : 'bg-transparent'
      }`}
      style={animatedStyle}
    >
      <AppIcon
        name={name}
        size={focused ? 21 : 20}
        color={focused ? '#1687A7' : '#7A8D96'}
        weight={focused ? 'bold' : 'regular'}
      />
    </Animated.View>
  );
}
