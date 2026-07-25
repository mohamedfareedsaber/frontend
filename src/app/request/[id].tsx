import { Pressable, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { DataRow } from '@/components/DataRow';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusPill } from '@/components/StatusPill';
import { Timeline } from '@/components/Timeline';
import { requests } from '@/data/mockData';
import { rtlText, rtlTextCenter } from '@/constants/theme';
import { formatMoney, requestProgress } from '@/utils/format';

export default function RequestDetailsScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = decodeURIComponent(String(params.id ?? ''));
  const request = requests.find((item) => item.id === id);

  if (!request) {
    return (
      <Screen>
        <AppHeader title="تفاصيل الطلب" />
        <View className="px-5">
          <Card>
            <Text
              className="text-center font-alex-bold text-[16px] text-ink"
              style={rtlTextCenter}
            >
              تعذر العثور على الطلب
            </Text>
          </Card>
        </View>
      </Screen>
    );
  }

  const progress = requestProgress(request.completedUnits, request.totalUnits);

  return (
    <Screen>
      <AppHeader title="تفاصيل الطلب" subtitle={request.id} />
      <View className="px-5">
        <Card>
          <View className="flex-row-reverse items-start">
            <View className="ml-3 h-[52px] w-[52px] items-center justify-center rounded-[18px] bg-primary-soft">
              <AppIcon name="requests" size={23} color="#1687A7" />
            </View>
            <View className="flex-1 items-end">
              <Text className="font-alex-bold text-[18px] text-ink" style={rtlText}>
                {request.title}
              </Text>
              <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
                {request.category}
              </Text>
              <View className="mt-3">
                <StatusPill status={request.status} />
              </View>
            </View>
          </View>

          <View className="mt-5 rounded-2xl bg-[#F6F9FB] p-4">
            <View className="flex-row-reverse items-center justify-between">
              <Text className="font-alex-bold text-[12px] text-ink" style={rtlText}>
                تقدم الطلب
              </Text>
              <Text className="font-alex-bold text-[12px] text-primary">{progress}%</Text>
            </View>
            <View className="mt-3">
              <ProgressBar value={progress} height={9} />
            </View>
            <Text
              className="mt-2 text-right font-alex text-[10px] text-muted"
              style={rtlText}
            >
              {request.completedUnits} من {request.totalUnits} خطوات مكتملة
            </Text>
          </View>

          <View className="mt-4 rounded-2xl border border-[#C9E1EE] bg-primary-soft px-4 py-3">
            <Text className="font-alex-bold text-[10px] text-[#34637B]" style={rtlText}>
              الإجراء المطلوب الآن
            </Text>
            <Text
              className="mt-1 font-alex-bold text-[13px] text-primary-dark"
              style={rtlText}
            >
              {request.nextAction}
            </Text>
          </View>
        </Card>

        <View className="mt-6">
          <SectionHeader title="تفاصيل التكلفة" />
        </View>
        <Card>
          <View className="flex-row-reverse justify-between">
            <View className="flex-1 items-end">
              <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
                إجمالي التكلفة
              </Text>
              <Text className="mt-1 font-alex-bold text-[17px] text-ink" style={rtlText}>
                {formatMoney(request.totalCost)}
              </Text>
            </View>
            <View className="mx-3 w-px bg-[#E4ECF1]" />
            <View className="flex-1 items-end">
              <Text className="font-alex text-[10px] text-[#81909C]" style={rtlText}>
                ما تتحمله الهيئة
              </Text>
              <Text
                className="mt-1 font-alex-bold text-[17px] text-success"
                style={rtlText}
              >
                {formatMoney(request.authorityShare)}
              </Text>
            </View>
          </View>
          <View className="mt-4 flex-row-reverse items-center justify-between rounded-2xl bg-primary-soft px-4 py-3">
            <Text className="font-alex-bold text-[12px] text-[#536A7B]" style={rtlText}>
              مساهمة المنتفع
            </Text>
            <Text className="font-alex-bold text-[18px] text-primary" style={rtlText}>
              {formatMoney(request.memberShare)}
            </Text>
          </View>
          <Text
            className="mt-3 font-alex text-[9px] leading-5 text-[#8796A1]"
            style={rtlText}
          >
            القيم المعروضة تجريبية وتُستبدل لاحقًا بالبيانات القادمة من النظام الخلفي.
          </Text>
        </Card>

        <View className="mt-6">
          <SectionHeader title="بيانات الإحالة والموافقة" />
        </View>
        <Card>
          <DataRow label="رقم الإحالة" value={request.referralNumber} icon="document" />
          <DataRow
            label="رقم الموافقة"
            value={request.approvalNumber ?? 'لم تصدر بعد'}
            icon="check"
          />
          <DataRow label="الطبيب المحيل" value={request.doctor} icon="medical" />
          <DataRow label="الوحدة المحيلة" value={request.unit} icon="unit" />
          <DataRow
            label="تاريخ إنشاء الطلب"
            value={request.requestedAt}
            icon="calendar"
            last
          />
        </Card>

        <View className="mt-6">
          <SectionHeader title="مقدم الخدمة والموعد" />
        </View>
        <Pressable
          onPress={() => router.push(`/provider/${request.providerId}`)}
          className="active:opacity-75"
        >
          <Card>
            <View className="flex-row-reverse items-center">
              <View className="ml-3 h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft">
                <AppIcon name="hospital" size={20} color="#1687A7" />
              </View>
              <View className="flex-1 items-end">
                <Text className="font-alex-bold text-[14px] text-ink" style={rtlText}>
                  {request.provider}
                </Text>
                <Text className="mt-1 font-alex text-[11px] text-muted" style={rtlText}>
                  {request.appointment ?? 'لم يتم تحديد الموعد بعد'}
                </Text>
              </View>
              <AppIcon name="chevron" size={24} color="#657C88" />
            </View>
          </Card>
        </Pressable>

        <View className="mt-6">
          <SectionHeader title="خطوات الخدمة" />
        </View>
        <Card>
          {request.items.map((item, index) => (
            <View
              key={item.id}
              className={`flex-row-reverse items-center py-3 ${index < request.items.length - 1 ? 'border-b border-[#E7EFF3]' : ''}`}
            >
              <View
                className="ml-3 h-8 w-8 items-center justify-center rounded-full"
                style={{
                  backgroundColor:
                    item.status === 'مكتمل'
                      ? '#E8F7F1'
                      : item.status === 'مجدول'
                        ? '#FFF7E8'
                        : '#F1F5F8',
                }}
              >
                <Text
                  style={{
                    color:
                      item.status === 'مكتمل'
                        ? '#138467'
                        : item.status === 'مجدول'
                          ? '#B97712'
                          : '#81909C',
                    fontFamily: 'Alexandria_700Bold',
                    fontSize: 12,
                  }}
                >
                  {item.status === 'مكتمل' ? '✓' : item.status === 'مجدول' ? '◷' : '•'}
                </Text>
              </View>
              <Text
                className="flex-1 text-right font-alex-bold text-[12px] text-ink"
                style={rtlText}
              >
                {item.name}
              </Text>
              <Text className="font-alex-bold text-[10px] text-muted" style={rtlText}>
                {item.status}
              </Text>
            </View>
          ))}
        </Card>

        <View className="mt-6">
          <SectionHeader title="سجل تحديثات الطلب" />
        </View>
        <Card>
          <Timeline entries={request.timeline} />
        </Card>

        <View className="mt-6">
          <SectionHeader title="التعليمات والمستندات" />
        </View>
        <Card>
          <Text className="font-alex-bold text-[12px] text-ink" style={rtlText}>
            التعليمات
          </Text>
          {request.instructions.map((item) => (
            <View key={item} className="mt-3 flex-row-reverse items-start">
              <Text className="ml-2 font-alex text-primary">•</Text>
              <Text
                className="flex-1 font-alex text-[11px] leading-5 text-[#536A7B]"
                style={rtlText}
              >
                {item}
              </Text>
            </View>
          ))}
          <View className="my-4 h-px bg-[#E7EFF3]" />
          <Text className="font-alex-bold text-[12px] text-ink" style={rtlText}>
            المستندات
          </Text>
          {request.documents.map((item) => (
            <View key={item} className="mt-3 flex-row-reverse items-center">
              <AppIcon name="document" size={17} color="#1687A7" />
              <Text
                className="mr-2 flex-1 font-alex-bold text-[11px] text-[#536A7B]"
                style={rtlText}
              >
                {item}
              </Text>
              <Text className="font-alex-bold text-[10px] text-success" style={rtlText}>
                متوفر
              </Text>
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
