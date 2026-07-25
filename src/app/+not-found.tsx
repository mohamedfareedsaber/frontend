import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { rtlText, rtlTextCenter } from '@/constants/theme';

export default function NotFoundScreen() {
  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-canvas px-6">
      <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-primary-soft">
        <Text className="font-alex-bold text-[34px] text-primary">!</Text>
      </View>
      <Text
        className="mt-6 text-center font-alex-bold text-[22px] text-ink"
        style={rtlTextCenter}
      >
        الصفحة غير موجودة
      </Text>
      <Text
        className="mt-2 text-center font-alex text-[13px] leading-6 text-muted"
        style={rtlTextCenter}
      >
        تعذر الوصول إلى الصفحة المطلوبة داخل النسخة التجريبية.
      </Text>
      <Pressable
        onPress={() => router.replace('/(tabs)/home')}
        className="mt-6 rounded-2xl bg-primary-dark px-7 py-4 active:opacity-80"
      >
        <Text className="font-alex-bold text-white" style={rtlText}>
          العودة إلى الرئيسية
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}
