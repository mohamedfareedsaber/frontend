import { Pressable, Text, View } from 'react-native';
import type { InstallmentPlan } from '@/types';
import { AppIcon } from '@/components/AppIcon';
import { cardShadow, rtlText } from '@/constants/theme';
import { formatMoney, formatMoneyPrecise } from '@/utils/format';

export function InstallmentPlanCard({
  plan,
  onPress,
}: {
  plan: InstallmentPlan;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`اختيار تقسيط على ${plan.months} أشهر`}
      onPress={onPress}
      className="mb-3 flex-row-reverse items-center rounded-[24px] border border-white bg-white p-4 active:opacity-80"
      style={cardShadow}
    >
      <View className="ml-3 h-14 w-14 items-center justify-center rounded-[20px] bg-primary-soft">
        <Text className="font-alex-bold text-[17px] text-primary">{plan.months}</Text>
        <Text className="font-alex-medium text-[8px] text-primary" style={rtlText}>
          أشهر
        </Text>
      </View>

      <View className="flex-1 items-end">
        <View className="flex-row-reverse items-center">
          <Text className="font-alex-bold text-[13px] text-ink" style={rtlText}>
            {plan.title}
          </Text>
          {plan.recommended ? (
            <View className="mr-2 rounded-full bg-success-soft px-2.5 py-1">
              <Text className="font-alex-semibold text-[8px] text-success" style={rtlText}>
                الأنسب
              </Text>
            </View>
          ) : null}
        </View>
        <Text className="mt-1 font-alex text-[9px] text-muted" style={rtlText}>
          بدون فوائد • الإجمالي {formatMoney(plan.totalAmount)}
        </Text>
        <View className="mt-2 flex-row-reverse items-end">
          <Text className="font-alex-bold text-[15px] text-primary" style={rtlText}>
            {formatMoneyPrecise(plan.monthlyAmount)}
          </Text>
          <Text className="mr-1 font-alex text-[9px] text-muted" style={rtlText}>
            شهريًا
          </Text>
        </View>
      </View>

      <View className="mr-3 h-9 w-9 items-center justify-center rounded-xl bg-[#F1F5F8]">
        <AppIcon name="chevron" size={18} color="#536A7B" />
      </View>
    </Pressable>
  );
}
