import { Alert, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { DemoNotice } from '@/components/DemoNotice';
import { MenuRow } from '@/components/MenuRow';
import { Screen } from '@/components/Screen';
import { StatusPill } from '@/components/StatusPill';
import { useAuth } from '@/context/AuthContext';
import { beneficiary } from '@/data/mockData';
import { rtlText, rtlTextCenter } from '@/constants/theme';

export default function AccountScreen() {
  const { logout } = useAuth();

  const confirmLogout = () => {
    Alert.alert('تسجيل الخروج', 'هل تريد تسجيل الخروج من الحساب التجريبي؟', [
      { text: 'إلغاء', style: 'cancel' },
      {
        text: 'تسجيل الخروج',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/');
        },
      },
    ]);
  };

  return (
    <Screen>
      <AppHeader
        title="حسابي"
        subtitle="بيانات الانتفاع والخدمات المساندة"
        showBack={false}
      />
      <View className="px-5">
        <Card>
          <View className="flex-row-reverse items-center">
            <View className="ml-3 h-16 w-16 items-center justify-center rounded-[22px] bg-primary-dark">
              <Text className="font-alex-bold text-[22px] text-white">أ</Text>
            </View>
            <View className="flex-1 items-end">
              <Text className="font-alex-bold text-[18px] text-ink" style={rtlText}>
                {beneficiary.name}
              </Text>
              <Text
                className="mt-1 font-alex-semibold text-[11px] text-muted"
                style={rtlText}
              >
                {beneficiary.beneficiaryNumber}
              </Text>
              <View className="mt-2">
                <StatusPill status={beneficiary.coverageStatus} compact />
              </View>
            </View>
          </View>

          <View className="mt-4 flex-row-reverse justify-between rounded-[22px] bg-[#F6FAFC] p-3">
            <View className="items-end">
              <Text className="font-alex text-[9px] text-[#81909C]" style={rtlText}>
                المحافظة
              </Text>
              <Text className="mt-1 font-alex-bold text-[11px] text-ink" style={rtlText}>
                {beneficiary.governorate}
              </Text>
            </View>
            <View className="items-end">
              <Text className="font-alex text-[9px] text-[#81909C]" style={rtlText}>
                الملف العائلي
              </Text>
              <Text className="mt-1 font-alex-bold text-[11px] text-ink" style={rtlText}>
                {beneficiary.familyFileNumber}
              </Text>
            </View>
          </View>
        </Card>

        <View className="mt-4">
          <DemoNotice />
        </View>

        <Text
          className="mb-2 mt-6 text-right font-alex-bold text-[12px] text-muted"
          style={rtlText}
        >
          ملف الانتفاع
        </Text>
        <Card>
          <MenuRow
            icon="shield"
            title="اشتراكي والتغطية"
            subtitle="الحالة، جهة العمل وتوزيع الاشتراك"
            onPress={() => router.push('/coverage')}
          />
          <MenuRow
            icon="family"
            title="أفراد الأسرة"
            subtitle="الملف العائلي وحالة التغطية لكل فرد"
            onPress={() => router.push('/family')}
            last
          />
        </Card>

        <Text
          className="mb-2 mt-6 text-right font-alex-bold text-[12px] text-muted"
          style={rtlText}
        >
          الخدمات
        </Text>
        <Card>
          <MenuRow
            icon="medical"
            title="حزمة الخدمات الطبية"
            subtitle="الخدمات، الإحالات والمستندات المطلوبة"
            onPress={() => router.push('/catalog')}
          />
          <MenuRow
            icon="location"
            title="الشبكة الطبية"
            subtitle="البحث عن مقدم خدمة داخل الشبكة"
            onPress={() => router.push('/network')}
          />
          <MenuRow
            icon="complaint"
            title="الشكاوى والطلبات"
            subtitle="تقديم شكوى ومتابعة حالتها"
            onPress={() => router.push('/complaints')}
          />
          <MenuRow
            icon="bell"
            title="الإشعارات"
            subtitle="الموافقات والمواعيد والمستحقات"
            onPress={() => router.push('/notifications')}
            last
          />
        </Card>

        <Text
          className="mb-2 mt-6 text-right font-alex-bold text-[12px] text-muted"
          style={rtlText}
        >
          المساعدة
        </Text>
        <Card>
          <MenuRow
            icon="shield"
            title="الخصوصية والأمان"
            subtitle="حماية البيانات وآلية استخدام النسخة التجريبية"
            onPress={() => router.push('/privacy')}
          />
          <MenuRow
            icon="support"
            title="الدعم والتواصل"
            subtitle="الخط الساخن وبيانات التواصل"
            onPress={() => router.push('/support')}
            last
          />
        </Card>

        <Pressable
          onPress={confirmLogout}
          className="mt-6 h-[52px] flex-row-reverse items-center justify-center rounded-[22px] border border-[#F0C9D2] bg-danger-soft active:opacity-70"
        >
          <AppIcon name="logout" size={20} color="#B64050" />
          <Text className="mr-2 font-alex-bold text-[13px] text-[#B63247]" style={rtlText}>
            تسجيل الخروج
          </Text>
        </Pressable>

        <Text
          className="mt-5 text-center font-alex text-[9px] leading-5 text-[#93A3AF]"
          style={rtlTextCenter}
        >
          تأميني • نسخة Android تجريبية • Expo Router + NativeWind
        </Text>
      </View>
    </Screen>
  );
}
