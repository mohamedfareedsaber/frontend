import { Image, Linking, Pressable, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { DataRow } from '@/components/DataRow';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { providers } from '@/data/mockData';
import { rtlText, rtlTextCenter } from '@/constants/theme';

export default function ProviderDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const provider = providers.find((item) => item.id === String(id));

  if (!provider) {
    return (
      <Screen>
        <AppHeader title="مقدم الخدمة" />
        <View className="px-5">
          <Card>
            <Text className="text-center font-alex-bold text-ink" style={rtlTextCenter}>
              تعذر العثور على مقدم الخدمة
            </Text>
          </Card>
        </View>
      </Screen>
    );
  }

  const openMap = () =>
    Linking.openURL(
      `geo:${provider.lat},${provider.lng}?q=${encodeURIComponent(provider.name)}`,
    );
  const call = () => Linking.openURL(`tel:${provider.phone}`);

  return (
    <Screen>
      <AppHeader title="تفاصيل مقدم الخدمة" subtitle={provider.type} />
      <View className="px-5">
        <Card className="overflow-hidden p-0">
          <Image
            source={require('../../../assets/images/map-placeholder.png')}
            resizeMode="cover"
            className="h-44 w-full"
          />
          <View className="p-4">
            <View className="flex-row-reverse items-start">
              <View className="ml-3 h-[52px] w-[52px] items-center justify-center rounded-[18px] bg-primary-soft">
                <AppIcon
                  name={
                    provider.type.includes('مستشفى')
                      ? 'hospital'
                      : provider.type.includes('معمل')
                        ? 'lab'
                        : 'medical'
                  }
                  size={23}
                  color="#1687A7"
                />
              </View>
              <View className="flex-1 items-end">
                <Text className="font-alex-bold text-[18px] text-ink" style={rtlText}>
                  {provider.name}
                </Text>
                <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
                  {provider.type} • {provider.sector}
                </Text>
              </View>
              <View className="rounded-xl bg-warning-soft px-2 py-1.5">
                <Text className="font-alex-bold text-[10px] text-[#B97712]">
                  ★ {provider.rating}
                </Text>
              </View>
            </View>

            <View className="mt-4 flex-row-reverse gap-3">
              <Pressable
                onPress={call}
                className="h-12 flex-1 flex-row-reverse items-center justify-center rounded-2xl bg-primary-dark active:opacity-80"
              >
                <AppIcon name="phone" size={18} color="#FFFFFF" />
                <Text
                  className="mr-2 font-alex-bold text-[12px] text-white"
                  style={rtlText}
                >
                  اتصال
                </Text>
              </Pressable>
              <Pressable
                onPress={openMap}
                className="h-12 flex-1 flex-row-reverse items-center justify-center rounded-2xl border border-[#BFDDEA] bg-[#EAF7FB] active:opacity-75"
              >
                <AppIcon name="location" size={18} color="#1687A7" />
                <Text
                  className="mr-2 font-alex-bold text-[12px] text-primary"
                  style={rtlText}
                >
                  الخريطة
                </Text>
              </Pressable>
            </View>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="بيانات المنشأة" />
        </View>
        <Card>
          <DataRow label="العنوان" value={provider.address} icon="location" />
          <DataRow label="رقم الهاتف" value={provider.phone} icon="phone" />
          <DataRow label="مواعيد العمل" value={provider.hours} icon="clock" />
          <DataRow label="المسافة" value={provider.distance} icon="location" />
          <DataRow
            label="حالة العمل"
            value={provider.availableNow ? 'متاح الآن' : 'مغلق الآن'}
            icon="info"
            valueColor={provider.availableNow ? '#138467' : '#B64050'}
          />
          <DataRow
            label="الإحالة"
            value={provider.needsReferral ? 'يتطلب إحالة سارية' : 'لا يتطلب إحالة أولية'}
            icon="document"
            last
          />
        </Card>

        <View className="mt-6">
          <SectionHeader title="التخصصات والخدمات" />
        </View>
        <Card>
          <View className="flex-row-reverse flex-wrap gap-2">
            {provider.specialties.map((specialty) => (
              <View key={specialty} className="rounded-full bg-primary-soft px-3 py-2">
                <Text className="font-alex-bold text-[10px] text-primary" style={rtlText}>
                  {specialty}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        <Card className="mt-4 bg-warning-soft" style={{ shadowOpacity: 0 }}>
          <Text className="font-alex text-[10px] leading-5 text-[#8A642C]" style={rtlText}>
            بيانات مقدم الخدمة والمسافات في هذه النسخة تجريبية لأغراض تصميم تجربة المستخدم.
          </Text>
        </Card>
      </View>
    </Screen>
  );
}
