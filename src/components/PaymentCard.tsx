import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { Payment } from '@/types';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { StatusPill } from '@/components/StatusPill';
import { rtlText } from '@/constants/theme';
import { formatMoney } from '@/utils/format';

export function PaymentCard({ payment }: { payment: Payment }) {
  return (
    <Pressable
      onPress={() => router.push(`/payment/${payment.id}`)}
      className="mb-3 active:opacity-80"
    >
      <Card>
        <View className="flex-row-reverse items-center">
          <View className="ml-3 h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft">
            <AppIcon name="dues" size={19} color="#1687A7" />
          </View>
          <View className="flex-1 items-end">
            <Text className="font-alex-bold text-[14px] text-ink" style={rtlText}>
              {payment.period}
            </Text>
            <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
              {payment.id}
            </Text>
          </View>
          <StatusPill status={payment.status} compact />
        </View>
        <View className="mt-4 flex-row-reverse items-end justify-between border-t border-[#E7EFF3] pt-3">
          <View className="items-end">
            <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
              حصة المنتفع
            </Text>
            <Text className="mt-1 font-alex-bold text-[15px] text-primary" style={rtlText}>
              {formatMoney(payment.memberShare)}
            </Text>
          </View>
          <View className="items-end">
            <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
              إجمالي الاشتراك
            </Text>
            <Text className="mt-1 font-alex-bold text-[13px] text-ink" style={rtlText}>
              {formatMoney(payment.amount)}
            </Text>
          </View>
          <AppIcon name="chevron" size={23} color="#657C88" />
        </View>
      </Card>
    </Pressable>
  );
}
