import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { notifications } from '@/data/mockData';
import { rtlText } from '@/constants/theme';

const iconByType = {
  request: 'requests' as const,
  payment: 'dues' as const,
  appointment: 'calendar' as const,
  general: 'bell' as const,
};

export default function NotificationsScreen() {
  return (
    <Screen>
      <AppHeader title="الإشعارات" subtitle="آخر تحديثات الطلبات والمواعيد" />
      <View className="px-5">
        {notifications.map((notification) => (
          <Pressable
            key={notification.id}
            onPress={() => {
              if (notification.type === 'request') router.push('/(tabs)/requests');
              if (notification.type === 'payment') router.push('/(tabs)/dues');
              if (notification.type === 'appointment') router.push('/(tabs)/unit');
            }}
            className="mb-3 active:opacity-75"
          >
            <Card className={notification.read ? '' : 'border-[#BFDDEA] bg-[#F5FBFE]'}>
              <View className="flex-row-reverse items-start">
                <View className="ml-3 h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft">
                  <AppIcon name={iconByType[notification.type]} size={20} color="#1687A7" />
                </View>
                <View className="flex-1 items-end">
                  <View className="w-full flex-row-reverse items-start justify-between">
                    <Text
                      className="flex-1 text-right font-alex-bold text-[14px] text-ink"
                      style={rtlText}
                    >
                      {notification.title}
                    </Text>
                    {!notification.read ? (
                      <View className="mr-2 mt-1.5 h-2.5 w-2.5 rounded-full bg-primary" />
                    ) : null}
                  </View>
                  <Text
                    className="mt-2 font-alex text-[11px] leading-5 text-[#536A7B]"
                    style={rtlText}
                  >
                    {notification.body}
                  </Text>
                  <Text
                    className="mt-2 font-alex-bold text-[9px] text-[#93A3AF]"
                    style={rtlText}
                  >
                    {notification.date}
                  </Text>
                </View>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
