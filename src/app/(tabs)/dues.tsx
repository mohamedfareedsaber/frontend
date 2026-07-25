import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { InstallmentPlanCard } from '@/components/InstallmentPlanCard';
import { PaymentCard } from '@/components/PaymentCard';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { coverage, installmentPlans, payments, requests } from '@/data/mockData';
import { rtlText } from '@/constants/theme';
import { formatMoney } from '@/utils/format';

export default function DuesScreen() {
  const paid = payments
    .filter((item) => item.status === 'مسدد')
    .reduce((sum, item) => sum + item.memberShare, 0);
  const due = payments
    .filter((item) => item.status === 'مستحق' || item.status === 'متأخر')
    .reduce((sum, item) => sum + item.memberShare, 0);
  const serviceContributions = requests.reduce((sum, item) => sum + item.memberShare, 0);

  return (
    <Screen>
      <AppHeader
        title="المدفوعات والمستحقات"
        subtitle="السداد، خطط التقسيط وسجل اشتراكاتك"
        showBack={false}
      />
      <View className="px-5">
        <View className="relative overflow-hidden rounded-[28px] bg-primary-dark p-5">
          <View className="absolute -left-16 -top-16 h-44 w-44 rounded-full bg-[#1D7AA6] opacity-40" />
          <View className="flex-row-reverse items-start justify-between">
            <View className="items-end">
              <Text className="font-alex-bold text-[11px] text-[#BFD7E5]" style={rtlText}>
                المساهمة الحالية المستحقة
              </Text>
              <Text className="mt-2 font-alex-bold text-[30px] text-white" style={rtlText}>
                {formatMoney(coverage.currentDue)}
              </Text>
              <Text className="mt-2 font-alex text-[11px] text-[#BFD7E5]" style={rtlText}>
                عن شهر أغسطس 2026
              </Text>
            </View>
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.15]">
              <AppIcon name="dues" size={22} color="#FFFFFF" />
            </View>
          </View>
          <View className="mt-5 flex-row-reverse justify-between border-t border-white/[0.15] pt-4">
            <View className="items-end">
              <Text className="font-alex text-[9px] text-[#AFC8D8]" style={rtlText}>
                مسدد حتى
              </Text>
              <Text className="mt-1 font-alex-bold text-[11px] text-white" style={rtlText}>
                {coverage.paidUntil}
              </Text>
            </View>
            <View className="items-end">
              <Text className="font-alex text-[9px] text-[#AFC8D8]" style={rtlText}>
                حالة الحساب
              </Text>
              <Text
                className="mt-1 font-alex-bold text-[11px] text-[#8EE1C2]"
                style={rtlText}
              >
                منتظم
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="الانتقال إلى بوابة الدفع التجريبية"
            onPress={() => router.push({ pathname: '/checkout', params: { mode: 'full' } })}
            className="mt-5 h-14 flex-row-reverse items-center justify-center rounded-[20px] bg-white active:opacity-85"
          >
            <Text
              className="ml-2 font-alex-bold text-[13px] text-primary-dark"
              style={rtlText}
            >
              ادفع الآن
            </Text>
            <AppIcon name="dues" size={20} color="#123A56" weight="medium" />
          </Pressable>
          <Text className="mt-2 text-center font-alex text-[8px] text-[#AFC8D8]">
            بوابة تجريبية للعرض فقط — لا يتم تنفيذ أي خصم مالي
          </Text>
        </View>

        <View className="mt-4 flex-row-reverse gap-3">
          <View className="flex-1 items-end rounded-[20px] border border-line bg-white p-4">
            <Text className="font-alex text-[10px] text-muted" style={rtlText}>
              إجمالي المسدد
            </Text>
            <Text className="mt-2 font-alex-bold text-[18px] text-success" style={rtlText}>
              {formatMoney(paid)}
            </Text>
          </View>
          <View className="flex-1 items-end rounded-[20px] border border-line bg-white p-4">
            <Text className="font-alex text-[10px] text-muted" style={rtlText}>
              إجمالي المستحق
            </Text>
            <Text className="mt-2 font-alex-bold text-[18px] text-primary" style={rtlText}>
              {formatMoney(due)}
            </Text>
          </View>
        </View>

        <View className="mt-7">
          <SectionHeader
            title="خطط التقسيط"
            subtitle="اختر المدة المناسبة وادفع القسط الأول بالبطاقة"
          />
        </View>
        {installmentPlans.map((plan) => (
          <InstallmentPlanCard
            key={plan.id}
            plan={plan}
            onPress={() =>
              router.push({
                pathname: '/checkout',
                params: { mode: 'installment', months: String(plan.months) },
              })
            }
          />
        ))}

        <Card className="mt-1" style={{ shadowOpacity: 0.04 }}>
          <View className="flex-row-reverse items-center justify-between">
            <View className="items-end">
              <Text className="font-alex-semibold text-[11px] text-ink" style={rtlText}>
                وسائل الدفع التجريبية
              </Text>
              <Text className="mt-1 font-alex text-[9px] text-muted" style={rtlText}>
                بطاقات بنكية مؤمّنة
              </Text>
            </View>
            <View className="flex-row items-center gap-2">
              <View className="rounded-xl bg-[#F1F5FF] px-3 py-2">
                <Text className="font-alex-bold text-[10px] text-[#1A3FA3]">VISA</Text>
              </View>
              <View className="rounded-xl bg-[#FFF2ED] px-3 py-2">
                <Text className="font-alex-bold text-[9px] text-[#C84622]">Mastercard</Text>
              </View>
            </View>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="توزيع اشتراك الشهر" />
        </View>
        <Card>
          <View className="flex-row-reverse justify-between">
            <View className="flex-1 items-end">
              <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
                حصة المنتفع
              </Text>
              <Text
                className="mt-1 font-alex-bold text-[16px] text-primary"
                style={rtlText}
              >
                {formatMoney(coverage.memberShare)}
              </Text>
            </View>
            <View className="mx-3 w-px bg-[#E4ECF1]" />
            <View className="flex-1 items-end">
              <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
                حصة جهة العمل
              </Text>
              <Text
                className="mt-1 font-alex-bold text-[16px] text-primary"
                style={rtlText}
              >
                {formatMoney(coverage.employerShare)}
              </Text>
            </View>
            <View className="mx-3 w-px bg-[#E4ECF1]" />
            <View className="flex-1 items-end">
              <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
                حصة الدولة
              </Text>
              <Text
                className="mt-1 font-alex-bold text-[16px] text-success"
                style={rtlText}
              >
                {formatMoney(coverage.stateShare)}
              </Text>
            </View>
          </View>
          <View className="mt-4 flex-row-reverse items-center justify-between rounded-2xl bg-[#F6F9FB] px-4 py-3">
            <Text className="font-alex text-[11px] text-muted" style={rtlText}>
              جهة السداد
            </Text>
            <Text className="font-alex-bold text-[12px] text-ink" style={rtlText}>
              {coverage.paymentSponsor}
            </Text>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="مساهمات الخدمات الطبية" />
        </View>
        <Card>
          <View className="flex-row-reverse items-center">
            <View className="ml-3 h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft">
              <AppIcon name="medical" size={20} color="#1687A7" />
            </View>
            <View className="flex-1 items-end">
              <Text className="font-alex text-[12px] text-muted" style={rtlText}>
                إجمالي مساهمة المنتفع في الطلبات
              </Text>
              <Text className="mt-1 font-alex-bold text-[20px] text-ink" style={rtlText}>
                {formatMoney(serviceContributions)}
              </Text>
            </View>
          </View>
          <Text
            className="mt-3 font-alex text-[10px] leading-5 text-[#7B8B97]"
            style={rtlText}
          >
            تعرض هذه القيمة بناءً على الطلبات التجريبية الحالية، وليست مطالبة مالية رسمية.
          </Text>
        </Card>

        <View className="mt-6">
          <SectionHeader title="سجل الاشتراكات" />
        </View>
        {payments.map((payment) => (
          <PaymentCard key={payment.id} payment={payment} />
        ))}

        <Card className="mt-1 bg-warning-soft" style={{ shadowOpacity: 0 }}>
          <View className="flex-row-reverse items-start">
            <AppIcon name="info" size={18} color="#B97712" />
            <View className="mr-2 flex-1 items-end">
              <Text className="font-alex-bold text-[12px] text-[#84540D]" style={rtlText}>
                ملاحظة مهمة
              </Text>
              <Text
                className="mt-1 font-alex text-[10px] leading-5 text-[#946B2E]"
                style={rtlText}
              >
                قواعد الاشتراكات والمساهمات يجب أن تأتي لاحقًا من النظام الخلفي، ولا تُثبت
                داخل التطبيق.
              </Text>
            </View>
          </View>
        </Card>
      </View>
    </Screen>
  );
}
