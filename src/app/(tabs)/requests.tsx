import { useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { EmptyState } from '@/components/EmptyState';
import { FilterChip } from '@/components/FilterChip';
import { RequestCard } from '@/components/RequestCard';
import { Screen } from '@/components/Screen';
import { SearchField } from '@/components/SearchField';
import { StatCard } from '@/components/StatCard';
import { requests } from '@/data/mockData';
import { rtlText } from '@/constants/theme';
import { formatMoney } from '@/utils/format';

const filters = ['الكل', 'نشطة', 'مكتملة'] as const;

export default function RequestsScreen() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('الكل');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return requests.filter((request) => {
      const matchesQuery = `${request.title} ${request.id} ${request.provider}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());
      const matchesFilter =
        filter === 'الكل' ||
        (filter === 'نشطة' && !['مكتمل', 'ملغي', 'مرفوض'].includes(request.status)) ||
        (filter === 'مكتملة' && request.status === 'مكتمل');
      return matchesQuery && matchesFilter;
    });
  }, [filter, query]);

  const active = requests.filter(
    (item) => !['مكتمل', 'ملغي', 'مرفوض'].includes(item.status),
  );
  const totalMemberShare = active.reduce((sum, item) => sum + item.memberShare, 0);

  return (
    <Screen>
      <AppHeader
        title="طلباتي وإحالاتي"
        subtitle="متابعة الطلبات والموافقات الطبية"
        showBack={false}
      />
      <View className="px-5">
        <View className="flex-row-reverse gap-3">
          <StatCard label="طلبات نشطة" value={String(active.length)} icon="requests" />
          <StatCard
            label="مساهمات الطلبات النشطة"
            value={formatMoney(totalMemberShare)}
            icon="money"
            accent="#1687A7"
            soft="#E9F7FA"
          />
        </View>

        <View className="mt-4">
          <SearchField
            value={query}
            onChangeText={setQuery}
            placeholder="ابحث باسم الخدمة أو رقم الطلب"
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ flexDirection: 'row-reverse', paddingVertical: 14 }}
        >
          {filters.map((item) => (
            <FilterChip
              key={item}
              label={item}
              active={filter === item}
              onPress={() => setFilter(item)}
            />
          ))}
        </ScrollView>

        <View className="mb-2 flex-row-reverse items-center justify-between">
          <Text className="font-alex-bold text-[17px] text-ink" style={rtlText}>
            الطلبات
          </Text>
          <Text className="font-alex-bold text-[11px] text-muted" style={rtlText}>
            {filtered.length} طلب
          </Text>
        </View>

        {filtered.length ? (
          filtered.map((item) => <RequestCard key={item.id} item={item} />)
        ) : (
          <EmptyState
            title="لا توجد طلبات مطابقة"
            description="جرّب تغيير حالة التصفية أو البحث بكلمة أخرى."
          />
        )}
      </View>
    </Screen>
  );
}
