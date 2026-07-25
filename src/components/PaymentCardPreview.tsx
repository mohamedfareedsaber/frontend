import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

type PaymentCardPreviewProps = {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  showBack: boolean;
};

export function PaymentCardPreview({
  cardholderName,
  cardNumber,
  expiry,
  cvv,
  showBack,
}: PaymentCardPreviewProps) {
  const rotation = useSharedValue(showBack ? 180 : 0);

  useEffect(() => {
    rotation.value = withTiming(showBack ? 180 : 0, {
      duration: 520,
      easing: Easing.inOut(Easing.cubic),
    });
  }, [rotation, showBack]);

  const frontStyle = useAnimatedStyle(() => ({
    opacity: interpolate(rotation.value, [0, 89, 90, 180], [1, 1, 0, 0]),
    transform: [{ perspective: 1100 }, { rotateY: `${rotation.value}deg` }],
  }));

  const backStyle = useAnimatedStyle(() => ({
    opacity: interpolate(rotation.value, [0, 89, 90, 180], [0, 0, 1, 1]),
    transform: [{ perspective: 1100 }, { rotateY: `${rotation.value + 180}deg` }],
  }));

  return (
    <View
      accessibilityLabel={showBack ? 'ظهر البطاقة ورمز CVV' : 'وجه بطاقة الدفع'}
      className="h-[210px]"
      style={{
        shadowColor: '#08283D',
        shadowOffset: { width: 0, height: 16 },
        shadowOpacity: 0.18,
        shadowRadius: 24,
        elevation: 8,
      }}
    >
      <Animated.View
        style={[
          {
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
          },
          frontStyle,
        ]}
      >
        <LinearGradient
          colors={['#101E2A', '#123A56', '#1687A7']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1, borderRadius: 26, overflow: 'hidden', padding: 20 }}
        >
          <View className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-white opacity-[0.06]" />
          <View className="absolute -right-12 -top-16 h-44 w-44 rounded-full border border-white/10" />

          <View className="flex-row items-center justify-between">
            <View className="h-8 w-11 overflow-hidden rounded-lg bg-[#E6C26A]">
              <View className="absolute left-1/2 h-full w-px bg-[#B79648]" />
              <View className="absolute top-1/2 h-px w-full bg-[#B79648]" />
            </View>
            <Text className="font-alex-bold text-[17px] italic text-white">VISA</Text>
          </View>

          <Text className="mt-7 font-alex-medium text-[17px] tracking-[2px] text-white">
            {cardNumber || '•••• •••• •••• ••••'}
          </Text>

          <View className="mt-6 flex-row items-end justify-between">
            <View>
              <Text className="font-alex text-[7px] text-[#BFD7E5]">VALID THRU</Text>
              <Text className="mt-1 font-alex-semibold text-[10px] text-white">
                {expiry || 'MM/YY'}
              </Text>
            </View>
            <View className="items-end">
              <Text className="font-alex text-[7px] text-[#BFD7E5]">CARD HOLDER</Text>
              <Text
                className="mt-1 max-w-[210px] font-alex-semibold text-[10px] text-white"
                numberOfLines={1}
              >
                {cardholderName || 'YOUR NAME'}
              </Text>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      <Animated.View
        style={[
          {
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
          },
          backStyle,
        ]}
      >
        <LinearGradient
          colors={['#0A1C29', '#123A56', '#176C82']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1, borderRadius: 26, overflow: 'hidden', paddingTop: 22 }}
        >
          <View className="absolute -bottom-24 -right-14 h-52 w-52 rounded-full bg-secondary opacity-[0.1]" />
          <View className="h-[46px] w-full bg-[#07141D]" />

          <View className="mt-5 px-5">
            <Text className="mb-2 text-right font-alex text-[7px] text-[#C6DAE5]">
              SECURITY CODE
            </Text>
            <View className="h-11 flex-row items-center overflow-hidden rounded-[10px] bg-white">
              <View className="h-full flex-1 justify-center px-3">
                <View className="h-px bg-[#D8E1E5]" />
                <View className="mt-1.5 h-px bg-[#D8E1E5]" />
                <View className="mt-1.5 h-px bg-[#D8E1E5]" />
              </View>
              <View className="h-full w-[66px] items-center justify-center bg-[#EEF3F5]">
                <Text className="font-alex-bold text-[13px] tracking-[2px] text-primary-dark">
                  {cvv || '•••'}
                </Text>
              </View>
            </View>

            <View className="mt-4 flex-row items-center justify-between">
              <Text className="font-alex text-[7px] tracking-[1px] text-[#BFD7E5]">
                DEMO PAYMENT CARD
              </Text>
              <Text className="font-alex-bold text-[16px] italic text-white">VISA</Text>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>
    </View>
  );
}
