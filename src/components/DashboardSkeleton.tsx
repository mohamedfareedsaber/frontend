import { View } from 'react-native';
import { Screen } from '@/components/Screen';

function SkeletonBlock({ className }: { className: string }) {
  return <View className={`rounded-2xl bg-[#E4EDF2] ${className}`} />;
}

export function DashboardSkeleton() {
  return (
    <Screen>
      <View className="px-5 pb-8 pt-3">
        <View className="flex-row-reverse items-center justify-between">
          <View className="items-end">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="mt-3 h-7 w-32" />
          </View>
          <SkeletonBlock className="h-12 w-12" />
        </View>

        <SkeletonBlock className="mt-5 h-[250px] w-full rounded-[30px]" />

        <SkeletonBlock className="mt-7 h-6 w-40 self-end" />
        <SkeletonBlock className="mt-4 h-48 w-full rounded-[26px]" />
        <SkeletonBlock className="mt-3 h-48 w-full rounded-[26px]" />

        <SkeletonBlock className="mt-7 h-6 w-32 self-end" />
        <View className="mt-4 flex-row-reverse gap-3">
          <SkeletonBlock className="h-32 flex-1 rounded-[24px]" />
          <SkeletonBlock className="h-32 flex-1 rounded-[24px]" />
        </View>
        <View className="mt-3 flex-row-reverse gap-3">
          <SkeletonBlock className="h-32 flex-1 rounded-[24px]" />
          <SkeletonBlock className="h-32 flex-1 rounded-[24px]" />
        </View>
      </View>
    </Screen>
  );
}
