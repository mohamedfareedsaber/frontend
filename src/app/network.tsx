import { useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { EmptyState } from '@/components/EmptyState';
import { FilterChip } from '@/components/FilterChip';
import { ProviderCard } from '@/components/ProviderCard';
import { Screen } from '@/components/Screen';
import { SearchField } from '@/components/SearchField';
import { providers } from '@/data/mockData';
import { rtlText } from '@/constants/theme';

const filters = ['الكل', 'وحدة طب أسرة', 'مستشفى', 'مركز أشعة', 'معمل', 'صيدلية'] as const;

export default function NetworkScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('الكل');

  const filtered = useMemo(() => {
    return providers.filter((provider) => {
      const haystack = `${provider.name} ${provider.type} ${provider.city} ${provider.specialties.join(' ')}`;
      const matchesQuery = haystack.includes(query.trim());
      const matchesFilter = filter === 'الكل' || provider.type.includes(filter);
      return matchesQuery && matchesFilter;
    });
  }, [filter, query]);

  return (
    <Screen>
      <AppHeader
        title="الشبكة الطبية"
        subtitle="البحث عن مقدم خدمة داخل الشبكة التجريبية"
      />
      <View className="px-5">
        <SearchField
          value={query}
          onChangeText={setQuery}
          placeholder="ابحث باسم المنشأة أو التخصص"
        />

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

        <View className="mb-3 flex-row-reverse items-center justify-between">
          <Text className="font-alex-bold text-[17px] text-ink" style={rtlText}>
            مقدمو الخدمة
          </Text>
          <Text className="font-alex-bold text-[11px] text-muted" style={rtlText}>
            {filtered.length} نتائج
          </Text>
        </View>

        {filtered.length ? (
          filtered.map((provider) => <ProviderCard key={provider.id} provider={provider} />)
        ) : (
          <EmptyState
            title="لا توجد نتائج مطابقة"
            description="غيّر نوع المنشأة أو ابحث باسم آخر داخل الشبكة الطبية."
            actionLabel="مسح البحث"
            onAction={() => {
              setQuery('');
              setFilter('الكل');
            }}
          />
        )}
      </View>
    </Screen>
  );
}
