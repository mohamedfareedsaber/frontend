import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { DataRow } from '@/components/DataRow';
import { DemoNotice } from '@/components/DemoNotice';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { coverage, family } from '@/data/mockData';
import { rtlText } from '@/constants/theme';
import { formatMoney } from '@/utils/format';

export default function CoverageScreen() {
  return (
    <Screen>
      <AppHeader title="اشتراكي والتغطية" subtitle="حالة الانتفاع وتفاصيل الاشتراك" />
      <View className="px-5">
        <Card>
          <View className="flex-row-reverse items-start justify-between">
            <View className="flex-1 items-end">
              <Text className="font-alex-bold text-[11px] text-muted" style={rtlText}>
                حالة الانتفاع
              </Text>
              <Text className="mt-2 font-alex-bold text-[22px] text-ink" style={rtlText}>
                {coverage.status}
              </Text>
              <Text className="mt-1 font-alex text-[12px] text-muted" style={rtlText}>
                {coverage.type}
              </Text>
            </View>
            <View className="h-14 w-14 items-center justify-center rounded-[20px] bg-success-soft">
              <AppIcon name="shield" size={25} color="#138467" />
            </View>
          </View>
          <View className="mt-4">
            <StatusPill status={coverage.status} />
          </View>
        </Card>

        <View className="mt-4">
          <DemoNotice />
        </View>

        <View className="mt-6">
          <SectionHeader title="بيانات التغطية" />
        </View>
        <Card>
          <DataRow label="المحافظة" value={coverage.governorate} icon="location" />
          <DataRow label="تاريخ بدء التغطية" value={coverage.startDate} icon="calendar" />
          <DataRow label="مسدد حتى" value={coverage.paidUntil} icon="check" />
          <DataRow label="المراجعة القادمة" value={coverage.nextReviewDate} icon="clock" />
          <DataRow label="جهة العمل" value={coverage.employer} icon="hospital" />
          <DataRow label="حالة الإعفاء" value={coverage.exemption} icon="info" last />
        </Card>

        <View className="mt-6">
          <SectionHeader title="توزيع الاشتراك الشهري" />
        </View>
        <Card>
          <View className="flex-row-reverse gap-3">
            <View className="flex-1 items-end rounded-2xl bg-primary-soft p-3">
              <Text className="font-alex text-[10px] text-muted" style={rtlText}>
                حصة المنتفع
              </Text>
              <Text
                className="mt-2 font-alex-bold text-[18px] text-primary"
                style={rtlText}
              >
                {formatMoney(coverage.memberShare)}
              </Text>
            </View>
            <View className="flex-1 items-end rounded-2xl bg-primary-soft p-3">
              <Text className="font-alex text-[10px] text-[#4F7890]" style={rtlText}>
                حصة جهة العمل
              </Text>
              <Text
                className="mt-2 font-alex-bold text-[18px] text-primary"
                style={rtlText}
              >
                {formatMoney(coverage.employerShare)}
              </Text>
            </View>
          </View>
          <View className="mt-3 items-end rounded-2xl bg-success-soft p-3">
            <Text className="font-alex text-[10px] text-[#4F816F]" style={rtlText}>
              ما تتحمله الدولة
            </Text>
            <Text className="mt-2 font-alex-bold text-[18px] text-success" style={rtlText}>
              {formatMoney(coverage.stateShare)}
            </Text>
          </View>
          <View className="mt-4 flex-row-reverse items-center justify-between border-t border-[#E7EFF3] pt-4">
            <Text className="font-alex text-[11px] text-muted" style={rtlText}>
              جهة السداد
            </Text>
            <Text className="font-alex-bold text-[12px] text-ink" style={rtlText}>
              {coverage.paymentSponsor}
            </Text>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="الملف العائلي" />
        </View>
        <Pressable onPress={() => router.push('/family')} className="active:opacity-75">
          <Card>
            <View className="flex-row-reverse items-center">
              <View className="ml-3 h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft">
                <AppIcon name="family" size={23} color="#1687A7" />
              </View>
              <View className="flex-1 items-end">
                <Text className="font-alex-bold text-[15px] text-ink" style={rtlText}>
                  {family.length} أفراد مشمولون
                </Text>
                <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
                  جميع الأفراد بحالة تغطية فعالة
                </Text>
              </View>
              <AppIcon name="chevron" size={24} color="#657C88" />
            </View>
          </Card>
        </Pressable>

        <Card className="mt-4 bg-warning-soft" style={{ shadowOpacity: 0 }}>
          <View className="flex-row-reverse items-start">
            <AppIcon name="info" size={18} color="#B97712" />
            <Text
              className="mr-2 flex-1 font-alex text-[10px] leading-5 text-[#8A642C]"
              style={rtlText}
            >
              قيم الاشتراك المعروضة ضمن البيانات التجريبية، وتُستبدل لاحقًا بالقواعد الرسمية
              القادمة من النظام الخلفي حسب فئة المنتفع.
            </Text>
          </View>
        </Card>
      </View>
    </Screen>
  );
}
