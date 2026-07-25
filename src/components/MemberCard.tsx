import { Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { beneficiary } from '@/data/mockData';
import { AppIcon } from '@/components/AppIcon';
import { BrandLogo } from '@/components/BrandLogo';
import { rtlText } from '@/constants/theme';

function IdentityValue({ value }: { value: string }) {
  return (
    <Text
      className="mt-1 font-alex-semibold text-[11px] text-white"
      numberOfLines={1}
      adjustsFontSizeToFit
      minimumFontScale={0.82}
      style={{ writingDirection: 'ltr', textAlign: 'right' }}
    >
      {value}
    </Text>
  );
}

export function MemberCard() {
  return (
    <Animated.View entering={FadeInDown.delay(100).springify().damping(19)}>
      <LinearGradient
        colors={['#08283D', '#123A56', '#176C82']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 30,
          padding: 20,
          shadowColor: '#08283D',
          shadowOffset: { width: 0, height: 16 },
          shadowOpacity: 0.2,
          shadowRadius: 26,
          elevation: 8,
        }}
      >
        <View className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-secondary opacity-[0.16]" />
        <View className="absolute -bottom-24 -right-20 h-56 w-56 rounded-full bg-white opacity-[0.05]" />
        <View className="absolute left-8 top-24 h-px w-64 rotate-[-12deg] bg-white opacity-[0.08]" />

        <View className="flex-row-reverse items-start justify-between">
          <View className="flex-1 items-end">
            <View className="flex-row-reverse items-center rounded-full border border-white/10 bg-white/10 px-3 py-1.5">
              <View className="ml-2 h-2 w-2 rounded-full bg-[#65E0C1]" />
              <Text
                className="font-alex-semibold text-[9px] text-[#E3F6F7]"
                style={rtlText}
              >
                بطاقة تأمين صحي رقمية
              </Text>
            </View>
            <Text className="mt-4 font-alex-bold text-[20px] text-white" style={rtlText}>
              {beneficiary.name}
            </Text>
            <View className="mt-2 flex-row-reverse items-center rounded-full bg-[#43C89B]/20 px-3 py-1.5">
              <AppIcon name="check" size={13} color="#9CF0D2" weight="bold" />
              <Text
                className="mr-1 font-alex-semibold text-[9px] text-[#B7F4DF]"
                style={rtlText}
              >
                التغطية {beneficiary.coverageStatus}
              </Text>
            </View>
          </View>

          <View className="ml-4">
            <BrandLogo inverse compact />
          </View>
        </View>

        <View className="mt-6 flex-row-reverse rounded-[22px] border border-white/10 bg-white/[0.08] px-4 py-3.5">
          <View className="flex-1 items-end">
            <Text className="font-alex text-[9px] text-[#AFCAD5]" style={rtlText}>
              رقم التأمين
            </Text>
            <IdentityValue value={beneficiary.beneficiaryNumber} />
          </View>
          <View className="mx-4 h-10 w-px bg-white/10" />
          <View className="flex-1 items-end">
            <Text className="font-alex text-[9px] text-[#AFCAD5]" style={rtlText}>
              الرقم القومي
            </Text>
            <IdentityValue value={beneficiary.nationalId} />
          </View>
        </View>

        <View className="mt-3 flex-row-reverse items-center rounded-[20px] border border-white/10 bg-white/[0.06] px-4 py-3">
          <View className="flex-1 items-end">
            <Text className="font-alex text-[9px] text-[#AFCAD5]" style={rtlText}>
              الملف العائلي
            </Text>
            <IdentityValue value={beneficiary.familyFileNumber} />
          </View>
          <View className="mx-4 h-9 w-px bg-white/10" />
          <View className="flex-1 items-end">
            <Text className="font-alex text-[9px] text-[#AFCAD5]" style={rtlText}>
              المحافظة
            </Text>
            <Text
              className="mt-1 font-alex-semibold text-[11px] text-white"
              style={rtlText}
            >
              {beneficiary.governorate}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}
