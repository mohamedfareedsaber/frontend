import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { StatusPill } from '@/components/StatusPill';
import { family } from '@/data/mockData';
import { rtlText } from '@/constants/theme';

export default function FamilyScreen() {
  return (
    <Screen>
      <AppHeader title="أفراد الأسرة" subtitle="الملف الطبي العائلي وحالة الانتفاع" />
      <View className="px-5">
        <View className="mb-4 flex-row-reverse gap-3">
          <View className="flex-1 items-end rounded-[20px] border border-line bg-white p-4">
            <Text className="font-alex text-[10px] text-muted" style={rtlText}>
              إجمالي الأفراد
            </Text>
            <Text className="mt-2 font-alex-bold text-[22px] text-ink">
              {family.length}
            </Text>
          </View>
          <View className="flex-1 items-end rounded-[20px] border border-line bg-white p-4">
            <Text className="font-alex text-[10px] text-muted" style={rtlText}>
              تغطية فعالة
            </Text>
            <Text className="mt-2 font-alex-bold text-[22px] text-success">
              {family.filter((item) => item.status === 'فعّالة').length}
            </Text>
          </View>
        </View>

        {family.map((member) => (
          <Pressable
            key={member.id}
            onPress={() => router.push(`/family/${member.id}`)}
            className="mb-3 active:opacity-75"
          >
            <Card>
              <View className="flex-row-reverse items-center">
                <View className="ml-3 h-14 w-14 items-center justify-center rounded-[20px] bg-primary-dark">
                  <Text className="font-alex-bold text-[20px] text-white">
                    {member.name.charAt(0)}
                  </Text>
                </View>
                <View className="flex-1 items-end">
                  <Text className="font-alex-bold text-[15px] text-ink" style={rtlText}>
                    {member.name}
                  </Text>
                  <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
                    {member.relation} • {member.age} سنة
                  </Text>
                  <Text
                    className="mt-1 font-alex-semibold text-[10px] text-[#81909C]"
                    style={rtlText}
                  >
                    {member.memberId}
                  </Text>
                </View>
                <View className="items-end">
                  <StatusPill status={member.status} compact />
                  <View className="mt-2">
                    <AppIcon name="chevron" size={23} color="#657C88" />
                  </View>
                </View>
              </View>
              <View className="mt-4 flex-row-reverse items-center justify-between rounded-2xl bg-[#F6F9FB] px-3 py-3">
                <Text className="font-alex text-[10px] text-muted" style={rtlText}>
                  طبيب الأسرة
                </Text>
                <Text className="font-alex-bold text-[11px] text-ink" style={rtlText}>
                  {member.doctor}
                </Text>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
