import { Text, View } from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { DataRow } from '@/components/DataRow';
import { DemoNotice } from '@/components/DemoNotice';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { rtlText } from '@/constants/theme';

const safeguards = [
  {
    icon: 'shield' as const,
    title: 'إخفاء البيانات الحساسة',
    description:
      'يظهر الرقم القومي وأرقام الملفات بصورة مخفية جزئيًا داخل الواجهات العامة.',
  },
  {
    icon: 'profile' as const,
    title: 'دخول محمي',
    description: 'النسخة الفعلية تُجهّز لدعم رقم الهاتف المسجل ورمز التحقق لمرة واحدة.',
  },
  {
    icon: 'document' as const,
    title: 'صلاحيات واضحة',
    description:
      'يعرض الحساب بيانات المنتفع وأفراد ملفه العائلي فقط وفق الصلاحيات المعتمدة.',
  },
  {
    icon: 'refresh' as const,
    title: 'استمرارية الاستخدام',
    description:
      'يمكن عرض آخر نسخة محفوظة من بطاقة الانتفاع والبيانات الأساسية عند ضعف الاتصال.',
  },
];

export default function PrivacyScreen() {
  return (
    <Screen>
      <AppHeader
        title="الخصوصية والأمان"
        subtitle="كيف يحافظ تطبيق تأميني على بيانات المنتفع"
      />

      <View className="px-5">
        <View className="mb-5">
          <DemoNotice />
        </View>

        <View className="overflow-hidden rounded-[28px] bg-primary-dark p-5">
          <View className="absolute -left-12 -top-14 h-40 w-40 rounded-full bg-primary opacity-25" />
          <View className="h-12 w-12 items-center justify-center self-end rounded-2xl bg-white/10">
            <AppIcon name="shield" size={24} color="#FFFFFF" />
          </View>
          <Text
            className="mt-4 text-right font-alex-bold text-[21px] text-white"
            style={rtlText}
          >
            بياناتك الصحية مسؤولية
          </Text>
          <Text
            className="mt-2 text-right font-alex text-[12px] leading-6 text-[#D4E7F1]"
            style={rtlText}
          >
            صُممت الواجهة لتقليل ظهور البيانات الحساسة، وتوضيح حالة الحساب والموافقات دون
            كشف معلومات أكثر من المطلوب.
          </Text>
        </View>

        <View className="mt-6">
          <SectionHeader title="ضوابط الأمان" />
          {safeguards.map((item) => (
            <Card key={item.title} className="mb-3">
              <View className="flex-row-reverse items-start">
                <View className="ml-3 h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft">
                  <AppIcon name={item.icon} size={20} color="#1687A7" />
                </View>
                <View className="flex-1 items-end">
                  <Text className="font-alex-bold text-[14px] text-ink" style={rtlText}>
                    {item.title}
                  </Text>
                  <Text
                    className="mt-1 font-alex text-[11px] leading-6 text-muted"
                    style={rtlText}
                  >
                    {item.description}
                  </Text>
                </View>
              </View>
            </Card>
          ))}
        </View>

        <View className="mt-3">
          <SectionHeader title="بيانات النسخة التجريبية" />
          <Card>
            <DataRow label="نوع البيانات" value="Mock Data لأغراض العرض" icon="document" />
            <DataRow label="الاتصال بأنظمة الهيئة" value="غير متصل" icon="refresh" />
            <DataRow label="تخزين بيانات حقيقية" value="لا يوجد" icon="shield" last />
          </Card>
        </View>
      </View>
    </Screen>
  );
}
