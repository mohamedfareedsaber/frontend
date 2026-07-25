import { Linking, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { support } from '@/data/mockData';
import { rtlText } from '@/constants/theme';

const topics = [
  'مشكلة في التسجيل أو تحديث البيانات',
  'استفسار عن اشتراك أو مساهمة مالية',
  'تأخر إحالة أو موافقة طبية',
  'عدم توافر الخدمة لدى مقدم الخدمة',
  'مشكلة في بطاقة الانتفاع الرقمية',
];

export default function SupportScreen() {
  return (
    <Screen>
      <AppHeader title="الدعم والتواصل" subtitle="قنوات المساعدة داخل النسخة التجريبية" />
      <View className="px-5">
        <View className="relative overflow-hidden rounded-[28px] bg-primary-dark p-5">
          <View className="absolute -left-14 -top-16 h-44 w-44 rounded-full bg-[#1D7AA6] opacity-40" />
          <View className="flex-row-reverse items-start">
            <View className="ml-3 h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.15]">
              <AppIcon name="support" size={24} color="#FFFFFF" />
            </View>
            <View className="flex-1 items-end">
              <Text className="font-alex-bold text-[18px] text-white" style={rtlText}>
                كيف يمكننا مساعدتك؟
              </Text>
              <Text
                className="mt-2 font-alex text-[11px] leading-5 text-[#C2D7E3]"
                style={rtlText}
              >
                اختر وسيلة التواصل المناسبة أو قدم شكوى لمتابعتها داخل التطبيق.
              </Text>
            </View>
          </View>
        </View>

        <View className="mt-5 flex-row-reverse gap-3">
          <Pressable
            onPress={() => Linking.openURL(`tel:${support.hotline}`)}
            className="flex-1 items-center rounded-[22px] border border-line bg-white p-4 active:opacity-75"
          >
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft">
              <AppIcon name="phone" size={22} color="#1687A7" />
            </View>
            <Text className="mt-3 font-alex-bold text-[15px] text-ink">
              {support.hotline}
            </Text>
            <Text className="mt-1 font-alex text-[10px] text-muted" style={rtlText}>
              الخط الساخن
            </Text>
          </Pressable>
          <Pressable
            onPress={() => Linking.openURL(`mailto:${support.email}`)}
            className="flex-1 items-center rounded-[22px] border border-line bg-white p-4 active:opacity-75"
          >
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft">
              <AppIcon name="document" size={22} color="#1687A7" />
            </View>
            <Text className="mt-3 font-alex-bold text-[11px] text-ink">
              {support.email}
            </Text>
            <Text className="mt-1 font-alex text-[10px] text-muted" style={rtlText}>
              البريد الإلكتروني
            </Text>
          </Pressable>
        </View>

        <View className="mt-6">
          <SectionHeader title="موضوعات يمكننا مساعدتك بها" />
        </View>
        <Card>
          {topics.map((topic, index) => (
            <View
              key={topic}
              className={`flex-row-reverse items-center py-3 ${index < topics.length - 1 ? 'border-b border-[#E7EFF3]' : ''}`}
            >
              <View className="ml-3 h-8 w-8 items-center justify-center rounded-full bg-primary-soft">
                <AppIcon name="check" size={15} color="#1687A7" />
              </View>
              <Text
                className="flex-1 text-right font-alex-bold text-[11px] text-[#536A7B]"
                style={rtlText}
              >
                {topic}
              </Text>
            </View>
          ))}
        </Card>

        <Pressable
          onPress={() => router.push('/complaints/new')}
          className="mt-5 h-14 flex-row-reverse items-center justify-center rounded-2xl bg-primary active:opacity-80"
        >
          <AppIcon name="complaint" size={20} color="#FFFFFF" />
          <Text className="mr-2 font-alex-bold text-[13px] text-white" style={rtlText}>
            تقديم شكوى أو طلب دعم
          </Text>
        </Pressable>

        <Card className="mt-4 bg-warning-soft" style={{ shadowOpacity: 0 }}>
          <Text className="font-alex text-[10px] leading-5 text-[#8A642C]" style={rtlText}>
            أزرار الاتصال والبريد تستخدم بيانات التواصل المنشورة، بينما الطلبات داخل التطبيق
            تجريبية وغير مرسلة فعليًا.
          </Text>
        </Card>
      </View>
    </Screen>
  );
}
