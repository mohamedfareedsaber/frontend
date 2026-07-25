import { Pressable, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { DataRow } from '@/components/DataRow';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { payments } from '@/data/mockData';
import { rtlText, rtlTextCenter } from '@/constants/theme';
import { formatMoney } from '@/utils/format';

export default function PaymentDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const payment = payments.find((item) => item.id === String(id));

  if (!payment) {
    return (
      <Screen>
        <AppHeader title="تفاصيل الاشتراك" />
        <View className="px-5">
          <Card>
            <Text className="text-center font-alex-bold text-ink" style={rtlTextCenter}>
              تعذر العثور على العملية
            </Text>
          </Card>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader title="تفاصيل الاشتراك" subtitle={payment.id} />
      <View className="px-5">
        <Card>
          <View className="flex-row-reverse items-start">
            <View className="ml-3 h-14 w-14 items-center justify-center rounded-[20px] bg-primary-soft">
              <AppIcon name="dues" size={23} color="#1687A7" />
            </View>
            <View className="flex-1 items-end">
              <Text className="font-alex text-[11px] text-muted" style={rtlText}>
                {payment.period}
              </Text>
              <Text className="mt-2 font-alex-bold text-[27px] text-ink" style={rtlText}>
                {formatMoney(payment.memberShare)}
              </Text>
              <Text className="mt-1 font-alex text-[10px] text-[#81909C]" style={rtlText}>
                حصة المنتفع
              </Text>
            </View>
            <StatusPill status={payment.status} compact />
          </View>
        </Card>

        {payment.status === 'مستحق' || payment.status === 'متأخر' ? (
          <Pressable
            onPress={() => router.push({ pathname: '/checkout', params: { mode: 'full' } })}
            className="mt-4 h-14 flex-row-reverse items-center justify-center rounded-[20px] bg-primary-dark active:opacity-85"
          >
            <Text className="ml-2 font-alex-bold text-[12px] text-white" style={rtlText}>
              دفع أو تقسيط المستحق
            </Text>
            <AppIcon name="dues" size={19} color="#FFFFFF" />
          </Pressable>
        ) : null}

        <View className="mt-6">
          <SectionHeader title="توزيع الاشتراك" />
        </View>
        <Card>
          <DataRow
            label="إجمالي الاشتراك"
            value={formatMoney(payment.amount)}
            icon="money"
          />
          <DataRow
            label="حصة المنتفع"
            value={formatMoney(payment.memberShare)}
            icon="profile"
            valueColor="#1687A7"
          />
          <DataRow
            label="حصة جهة العمل"
            value={formatMoney(payment.employerShare)}
            icon="hospital"
            valueColor="#1687A7"
          />
          <DataRow
            label="حصة الدولة"
            value={formatMoney(payment.stateShare)}
            icon="shield"
            valueColor="#138467"
            last
          />
        </Card>

        <View className="mt-6">
          <SectionHeader title="بيانات السداد" />
        </View>
        <Card>
          <DataRow label="حالة السداد" value={payment.status} icon="check" />
          <DataRow
            label="تاريخ السداد"
            value={payment.paidAt ?? 'لم يتم السداد بعد'}
            icon="calendar"
          />
          <DataRow label="طريقة السداد" value={payment.method ?? 'لم تحدد'} icon="dues" />
          <DataRow
            label="رقم الإيصال"
            value={payment.receipt ?? 'غير متوفر'}
            icon="document"
            last
          />
        </Card>

        <Card className="mt-4 bg-[#EAF7FB]" style={{ shadowOpacity: 0 }}>
          <Text className="font-alex text-[10px] leading-5 text-[#35647C]" style={rtlText}>
            الإيصالات والقيم داخل النسخة التجريبية غير صالحة للاستخدام المالي أو الرسمي.
          </Text>
        </Card>
      </View>
    </Screen>
  );
}
