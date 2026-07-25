import { Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { Card } from '@/components/Card';
import { DataRow } from '@/components/DataRow';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { Timeline } from '@/components/Timeline';
import { complaints } from '@/data/mockData';
import { rtlText, rtlTextCenter } from '@/constants/theme';

export default function ComplaintDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const complaint = complaints.find((item) => item.id === String(id));

  if (!complaint) {
    return (
      <Screen>
        <AppHeader title="تفاصيل الشكوى" />
        <View className="px-5">
          <Card>
            <Text className="text-center font-alex-bold text-ink" style={rtlTextCenter}>
              تعذر العثور على الطلب
            </Text>
          </Card>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader title="تفاصيل الشكوى" subtitle={complaint.id} />
      <View className="px-5">
        <Card>
          <View className="items-end">
            <StatusPill status={complaint.status} />
            <Text className="mt-4 font-alex-bold text-[18px] text-ink" style={rtlText}>
              {complaint.title}
            </Text>
            <Text
              className="mt-2 font-alex text-[11px] leading-6 text-[#536A7B]"
              style={rtlText}
            >
              {complaint.description}
            </Text>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="بيانات الطلب" />
        </View>
        <Card>
          <DataRow label="التصنيف" value={complaint.category} icon="complaint" />
          <DataRow label="تاريخ الإنشاء" value={complaint.createdAt} icon="calendar" />
          <DataRow label="آخر تحديث" value={complaint.lastUpdate} icon="clock" />
          <DataRow
            label="مقدم الخدمة"
            value={complaint.provider ?? 'غير مرتبط بمقدم خدمة'}
            icon="hospital"
            last
          />
        </Card>

        {complaint.response ? (
          <>
            <View className="mt-6">
              <SectionHeader title="رد الجهة المختصة" />
            </View>
            <Card className="bg-success-soft" style={{ shadowOpacity: 0 }}>
              <Text
                className="font-alex text-[11px] leading-6 text-[#376D5A]"
                style={rtlText}
              >
                {complaint.response}
              </Text>
            </Card>
          </>
        ) : null}

        <View className="mt-6">
          <SectionHeader title="سجل المتابعة" />
        </View>
        <Card>
          <Timeline entries={complaint.timeline} />
        </Card>
      </View>
    </Screen>
  );
}
