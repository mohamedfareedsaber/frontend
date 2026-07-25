import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { AppIcon } from '@/components/AppIcon';
import { rtlText } from '@/constants/theme';

export function SyncStatus() {
  const [syncing, setSyncing] = useState(false);
  const [label, setLabel] = useState('تمت المزامنة منذ لحظات');

  const sync = () => {
    if (syncing) return;
    setSyncing(true);
    setTimeout(() => {
      setLabel('تم تحديث البيانات الآن');
      setSyncing(false);
    }, 650);
  };

  return (
    <View className="flex-row-reverse items-center rounded-[20px] border border-[#D7E8F1] bg-white px-4 py-3">
      <View className="ml-3 h-9 w-9 items-center justify-center rounded-2xl bg-success-soft">
        <AppIcon name="check" size={17} color="#138467" />
      </View>
      <View className="flex-1 items-end">
        <Text className="font-alex-bold text-[11px] text-ink" style={rtlText}>
          البيانات متاحة وآمنة
        </Text>
        <Text className="mt-1 font-alex text-[10px] text-muted" style={rtlText}>
          {label} • آخر نسخة محفوظة متاحة عند انقطاع الاتصال
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="تحديث البيانات"
        onPress={sync}
        className="mr-3 h-9 w-9 items-center justify-center rounded-2xl bg-primary-soft active:opacity-70"
      >
        {syncing ? (
          <ActivityIndicator size="small" color="#1687A7" />
        ) : (
          <AppIcon name="refresh" size={18} color="#1687A7" />
        )}
      </Pressable>
    </View>
  );
}
