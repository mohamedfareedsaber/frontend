import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';
import { FilterChip } from '@/components/FilterChip';
import { Screen } from '@/components/Screen';
import { SearchField } from '@/components/SearchField';
import { serviceCategories } from '@/data/mockData';
import { rtlText } from '@/constants/theme';

const filters = ['الكل', 'بدون إحالة', 'تحتاج إحالة'] as const;

export default function CatalogScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('الكل');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return serviceCategories.filter((category) => {
      const matchesQuery =
        `${category.title} ${category.description} ${category.examples.join(' ')}`.includes(
          query.trim(),
        );
      const matchesFilter =
        filter === 'الكل' ||
        (filter === 'بدون إحالة' && !category.needsReferral) ||
        (filter === 'تحتاج إحالة' && category.needsReferral);
      return matchesQuery && matchesFilter;
    });
  }, [filter, query]);

  return (
    <Screen>
      <AppHeader
        title="حزمة الخدمات الطبية"
        subtitle="دليل تعريفي بالخدمات وشروط الحصول عليها"
      />
      <View className="px-5">
        <View className="rounded-[22px] border border-[#C8E5F1] bg-[#EAF7FB] p-4">
          <View className="flex-row-reverse items-start">
            <AppIcon name="info" size={18} color="#1687A7" />
            <Text
              className="mr-2 flex-1 font-alex text-[11px] leading-5 text-[#35647C]"
              style={rtlText}
            >
              هذه الصفحة لا تعرض باقات للشراء؛ بل توضح أنواع الخدمات التي يمكن أن تشملها
              التغطية، حسب الإحالة والموافقة وحالة المنتفع.
            </Text>
          </View>
        </View>

        <View className="mt-4">
          <SearchField
            value={query}
            onChangeText={setQuery}
            placeholder="ابحث عن خدمة أو تخصص"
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

        <Text
          className="mb-3 text-right font-alex-bold text-[17px] text-ink"
          style={rtlText}
        >
          الخدمات المتاحة
        </Text>
        {filtered.length ? (
          filtered.map((category) => {
            const expanded = expandedId === category.id;
            return (
              <Pressable
                key={category.id}
                onPress={() => setExpandedId(expanded ? null : category.id)}
                className="mb-3 active:opacity-85"
              >
                <Card>
                  <View className="flex-row-reverse items-start">
                    <View className="ml-3 h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft">
                      <AppIcon
                        name={category.icon as Parameters<typeof AppIcon>[0]['name']}
                        size={22}
                        color="#1687A7"
                      />
                    </View>
                    <View className="flex-1 items-end">
                      <Text className="font-alex-bold text-[15px] text-ink" style={rtlText}>
                        {category.title}
                      </Text>
                      <Text
                        className="mt-1 font-alex text-[11px] leading-5 text-muted"
                        style={rtlText}
                      >
                        {category.description}
                      </Text>
                      <View className="mt-3 flex-row-reverse flex-wrap gap-2">
                        <View className="rounded-full bg-[#F1F5F8] px-2.5 py-1.5">
                          <Text
                            className="font-alex-bold text-[9px] text-[#536A7B]"
                            style={rtlText}
                          >
                            {category.needsReferral
                              ? 'تحتاج إحالة'
                              : 'لا تحتاج إحالة أولية'}
                          </Text>
                        </View>
                        <View className="rounded-full bg-[#F1F5F8] px-2.5 py-1.5">
                          <Text
                            className="font-alex-bold text-[9px] text-[#536A7B]"
                            style={rtlText}
                          >
                            {category.needsApproval
                              ? 'قد تحتاج موافقة'
                              : 'لا تحتاج موافقة مسبقة'}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View className="mr-2 h-8 w-8 items-center justify-center rounded-xl bg-[#F1F5F8]">
                      <Text className="font-alex-bold text-[20px] text-muted">
                        {expanded ? '−' : '+'}
                      </Text>
                    </View>
                  </View>

                  {expanded ? (
                    <View className="mt-4 border-t border-[#E7EFF3] pt-4">
                      <Text className="font-alex-bold text-[12px] text-ink" style={rtlText}>
                        أمثلة للخدمات
                      </Text>
                      <View className="mt-2 flex-row-reverse flex-wrap gap-2">
                        {category.examples.map((item) => (
                          <View
                            key={item}
                            className="rounded-full bg-primary-soft px-3 py-2"
                          >
                            <Text
                              className="font-alex-bold text-[10px] text-primary"
                              style={rtlText}
                            >
                              {item}
                            </Text>
                          </View>
                        ))}
                      </View>
                      <Text
                        className="mt-4 font-alex-bold text-[12px] text-ink"
                        style={rtlText}
                      >
                        المساهمة والإعفاءات
                      </Text>
                      <Text
                        className="mt-2 font-alex text-[11px] leading-5 text-[#536A7B]"
                        style={rtlText}
                      >
                        {category.contribution}
                      </Text>
                      <Text
                        className="mt-1 font-alex text-[11px] leading-5 text-[#536A7B]"
                        style={rtlText}
                      >
                        {category.exemptions}
                      </Text>
                      <Text
                        className="mt-4 font-alex-bold text-[12px] text-ink"
                        style={rtlText}
                      >
                        المستندات المطلوبة
                      </Text>
                      {category.requiredDocuments.map((document) => (
                        <View key={document} className="mt-2 flex-row-reverse items-center">
                          <AppIcon name="document" size={16} color="#1687A7" />
                          <Text
                            className="mr-2 flex-1 font-alex-bold text-[10px] text-[#536A7B]"
                            style={rtlText}
                          >
                            {document}
                          </Text>
                        </View>
                      ))}
                    </View>
                  ) : null}
                </Card>
              </Pressable>
            );
          })
        ) : (
          <EmptyState
            title="لا توجد خدمات مطابقة"
            description="غيّر التصفية أو ابحث باسم تخصص أو خدمة مختلفة."
            actionLabel="عرض كل الخدمات"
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
