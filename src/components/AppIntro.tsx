import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  FadeInUp,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { BrandLogo } from '@/components/BrandLogo';
import { rtlTextCenter } from '@/constants/theme';

type AppIntroProps = {
  onFinish: () => void;
};

export function AppIntro({ onFinish }: AppIntroProps) {
  const markScale = useSharedValue(0.72);
  const markOpacity = useSharedValue(0);
  const pulse = useSharedValue(0);
  const progress = useSharedValue(0);

  useEffect(() => {
    markScale.value = withSpring(1, { damping: 13, stiffness: 115 });
    markOpacity.value = withTiming(1, { duration: 480 });
    pulse.value = withRepeat(
      withTiming(1, { duration: 1500, easing: Easing.out(Easing.quad) }),
      -1,
      false,
    );
    progress.value = withDelay(
      250,
      withTiming(1, { duration: 1850, easing: Easing.inOut(Easing.cubic) }),
    );

    const timer = setTimeout(onFinish, 2350);
    return () => clearTimeout(timer);
  }, [markOpacity, markScale, onFinish, progress, pulse]);

  const markStyle = useAnimatedStyle(() => ({
    opacity: markOpacity.value,
    transform: [{ scale: markScale.value }],
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 0.45, 1], [0.28, 0.16, 0]),
    transform: [{ scale: interpolate(pulse.value, [0, 1], [0.82, 1.5]) }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: interpolate(progress.value, [0, 1], [0, 188]),
  }));

  return (
    <SafeAreaView className="flex-1 bg-[#061F31]">
      <StatusBar style="light" />
      <LinearGradient
        colors={['#061F31', '#0B3048', '#176C82']}
        locations={[0, 0.62, 1]}
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <View className="absolute -left-28 -top-24 h-72 w-72 rounded-full border border-white/10 bg-secondary opacity-[0.08]" />
        <View className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full border border-white/10 bg-secondary opacity-[0.08]" />
        <View className="absolute left-9 top-[20%] h-2 w-2 rounded-full bg-[#8DE1E1] opacity-60" />
        <View className="absolute right-12 top-[28%] h-1.5 w-1.5 rounded-full bg-white opacity-50" />
        <View className="absolute bottom-[24%] left-16 h-1.5 w-1.5 rounded-full bg-white opacity-40" />

        <View className="h-48 w-48 items-center justify-center">
          <Animated.View
            className="absolute h-40 w-40 rounded-[52px] border border-[#8DE1E1]"
            style={pulseStyle}
          />

          <Animated.View style={markStyle}>
            <View
              className="h-[146px] w-[190px] items-center justify-center rounded-[40px] border border-white/15 bg-white/[0.07]"
              style={{
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 18 },
                shadowOpacity: 0.22,
                shadowRadius: 28,
                elevation: 12,
              }}
            >
              <View style={{ transform: [{ scale: 1.05 }] }}>
                <BrandLogo inverse />
              </View>
            </View>
          </Animated.View>
        </View>

        <Animated.Text
          entering={FadeInDown.delay(380).springify().damping(16)}
          className="mt-2 text-center font-alex-bold text-[38px] leading-[56px] text-white"
          style={rtlTextCenter}
        >
          تأميني
        </Animated.Text>

        <Animated.Text
          entering={FadeInUp.delay(650).duration(560)}
          className="mt-1 text-center font-alex-medium text-[13px] leading-7 text-[#D5E9EE]"
          style={rtlTextCenter}
        >
          رعايتك الصحية... أقرب إليك
        </Animated.Text>

        <Animated.View
          entering={FadeIn.delay(850).duration(500)}
          className="mt-10 h-1 w-[188px] overflow-hidden rounded-full bg-white/15"
        >
          <Animated.View
            className="h-full rounded-full bg-[#8DE1E1]"
            style={progressStyle}
          />
        </Animated.View>

        <Animated.Text
          entering={FadeIn.delay(1000).duration(500)}
          className="absolute bottom-10 text-center font-alex text-[9px] text-[#AFCBD5]"
          style={rtlTextCenter}
        >
          تجربة رقمية للتأمين الصحي الشامل
        </Animated.Text>
      </LinearGradient>
    </SafeAreaView>
  );
}
