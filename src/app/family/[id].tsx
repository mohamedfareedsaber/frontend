import { Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { DataRow } from '@/components/DataRow';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { family } from '@/data/mockData';
import { rtlText, rtlTextCenter } from '@/constants/theme';

export default function FamilyMemberDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const member = family.find((item) => item.id === String(id));

  if (!member) {
    return (
      <Screen>
        <AppHeader title="تفاصيل فرد الأسرة" />
        <View className="px-5">
          <Card>
            <Text className="text-center font-alex-bold text-ink" style={rtlTextCenter}>
              تعذر العثور على البيانات
            </Text>
          </Card>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader title="تفاصيل فرد الأسرة" subtitle={member.relation} />
      <View className="px-5">
        <Card>
          <View className="items-center">
            <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-primary-dark">
              <Text className="font-alex-bold text-[28px] text-white">
                {member.name.charAt(0)}
              </Text>
            </View>
            <Text
              className="mt-4 text-center font-alex-bold text-[20px] text-ink"
              style={rtlTextCenter}
            >
              {member.name}
            </Text>
            <Text
              className="mt-1 text-center font-alex text-[11px] text-muted"
              style={rtlTextCenter}
            >
              {member.memberId}
            </Text>
            <View className="mt-3">
              <StatusPill status={member.status} />
            </View>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="البيانات الأساسية" />
        </View>
        <Card>
          <DataRow label="صلة القرابة" value={member.relation} icon="family" />
          <DataRow label="تاريخ الميلاد" value={member.birthDate} icon="calendar" />
          <DataRow label="العمر" value={`${member.age} سنة`} icon="profile" />
          <DataRow
            label="الرقم القومي"
            value={member.nationalIdMasked}
            icon="document"
            last
          />
        </Card>

        <View className="mt-6">
          <SectionHeader title="الرعاية الصحية" />
        </View>
        <Card>
          <DataRow label="وحدة طب الأسرة" value={member.unit} icon="unit" />
          <DataRow label="طبيب الأسرة" value={member.doctor} icon="medical" />
          <DataRow label="آخر زيارة" value={member.lastVisit} icon="calendar" />
          <DataRow
            label="طلبات نشطة"
            value={`${member.activeRequests} طلب`}
            icon="requests"
            last
          />
        </Card>

        <View className="mt-6">
          <SectionHeader title="الحالات المزمنة المسجلة" />
        </View>
        <Card>
          {member.chronicConditions.map((condition) => (
            <View key={condition} className="flex-row-reverse items-center py-2">
              <View className="ml-3 h-8 w-8 items-center justify-center rounded-full bg-success-soft">
                <AppIcon name="check" size={15} color="#138467" />
              </View>
              <Text
                className="flex-1 text-right font-alex-bold text-[12px] text-[#536A7B]"
                style={rtlText}
              >
                {condition}
              </Text>
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
