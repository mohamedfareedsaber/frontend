import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Redirect, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { AppIntro } from '@/components/AppIntro';
import { AppIcon } from '@/components/AppIcon';
import { BrandLogo } from '@/components/BrandLogo';
import { DemoNotice } from '@/components/DemoNotice';
import { useAuth } from '@/context/AuthContext';
import { demoCredentials } from '@/data/mockData';
import { rtlText, rtlTextCenter } from '@/constants/theme';

const features = [
  { label: 'خدماتك الطبية', icon: 'medical' as const },
  { label: 'أسرتك وتغطيتك', icon: 'family' as const },
  { label: 'طلباتك لحظة بلحظة', icon: 'requests' as const },
];

let introShownInSession = false;

export default function LoginScreen() {
  const { isAuthenticated, login } = useAuth();
  const [showIntro, setShowIntro] = useState(!introShownInSession);
  const [beneficiaryNumber, setBeneficiaryNumber] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setError('');
  }, [beneficiaryNumber, nationalId]);

  if (showIntro) {
    return (
      <AppIntro
        onFinish={() => {
          introShownInSession = true;
          setShowIntro(false);
        }}
      />
    );
  }

  if (isAuthenticated) return <Redirect href="/(tabs)/home" />;

  const fillDemo = () => {
    setBeneficiaryNumber(demoCredentials.beneficiaryNumber);
    setNationalId(demoCredentials.nationalId);
  };

  const handleLogin = async () => {
    if (!beneficiaryNumber.trim()) {
      setError('أدخل رقم الانتفاع للمتابعة.');
      return;
    }

    if (!/^\d{14}$/.test(nationalId)) {
      setError('الرقم القومي يجب أن يتكوّن من 14 رقمًا.');
      return;
    }

    setLoading(true);
    const valid = await login(beneficiaryNumber, nationalId);
    setLoading(false);

    if (valid) {
      router.replace('/(tabs)/home');
      return;
    }

    setError('البيانات غير مطابقة للحساب التجريبي. اضغط «استخدام الحساب التجريبي».');
  };

  return (
    <SafeAreaView className="flex-1 bg-canvas" edges={['top']}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <LinearGradient
            colors={['#08283D', '#123A56', '#176C82']}
            locations={[0, 0.58, 1]}
            style={{
              minHeight: 390,
              overflow: 'hidden',
              paddingHorizontal: 24,
              paddingBottom: 80,
              paddingTop: 28,
            }}
          >
            <View className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10 bg-[#53C3C8] opacity-[0.12]" />
            <View className="absolute -left-20 -top-20 h-56 w-56 rounded-full border border-white/10 bg-[#53C3C8] opacity-[0.12]" />
            <View className="absolute bottom-8 left-1/2 h-20 w-20 -translate-x-10 rounded-full border border-white/10" />

            <Animated.View entering={FadeIn.duration(600)} className="items-center">
              <BrandLogo inverse />
              <View className="mt-5 rounded-full border border-white/10 bg-white/10 px-4 py-1.5">
                <Text
                  className="font-alex-semibold text-[10px] text-[#D9F4F4]"
                  style={rtlText}
                >
                  بوابتك الرقمية للتأمين الصحي الشامل
                </Text>
              </View>
              <Text
                className="mt-5 text-center font-alex-bold text-[32px] leading-[47px] text-white"
                style={rtlTextCenter}
              >
                كل رعايتك الصحية{'\n'}في مكان واحد
              </Text>
              <Text
                className="mt-3 max-w-[340px] text-center font-alex text-[13px] leading-7 text-[#D2E4EA]"
                style={rtlTextCenter}
              >
                تابع خدماتك وتغطيتك وطلباتك الطبية بسهولة وأمان من تطبيق تأميني.
              </Text>
            </Animated.View>

            <Animated.View
              entering={FadeInUp.delay(160).duration(500)}
              className="mt-6 flex-row-reverse justify-center gap-2"
            >
              {features.map((feature) => (
                <View
                  key={feature.label}
                  className="h-[84px] flex-1 items-center justify-center rounded-[20px] border border-white/10 bg-white/[0.08] px-2"
                >
                  <AppIcon name={feature.icon} size={18} color="#A8E7E7" />
                  <Text
                    className="mt-2 text-center font-alex-semibold text-[9px] leading-4 text-white"
                    style={rtlTextCenter}
                  >
                    {feature.label}
                  </Text>
                </View>
              ))}
            </Animated.View>
          </LinearGradient>

          <Animated.View
            entering={FadeInDown.delay(100).springify().damping(18)}
            className="mx-4 -mt-12 mb-7 rounded-[32px] border border-white bg-white px-5 pb-6 pt-6"
            style={{
              shadowColor: '#08283D',
              shadowOffset: { width: 0, height: 16 },
              shadowOpacity: 0.12,
              shadowRadius: 30,
              elevation: 8,
            }}
          >
            <View className="items-center">
              <View className="h-12 w-12 items-center justify-center rounded-[18px] bg-primary-soft">
                <AppIcon name="shield" size={23} color="#1687A7" weight="medium" />
              </View>
              <Text
                className="mt-3 text-center font-alex-bold text-[24px] text-ink"
                style={rtlTextCenter}
              >
                أهلًا بك
              </Text>
              <Text
                className="mt-1 text-center font-alex text-[12px] leading-6 text-muted"
                style={rtlTextCenter}
              >
                سجّل الدخول للوصول إلى ملفك الصحي
              </Text>
            </View>

            <Text
              className="mb-2 mt-6 text-right font-alex-semibold text-[11px] text-[#48616F]"
              style={rtlText}
            >
              رقم الانتفاع
            </Text>
            <View className="h-[58px] flex-row-reverse items-center rounded-[20px] border border-line bg-[#FAFCFC] px-4">
              <View className="h-9 w-9 items-center justify-center rounded-[14px] bg-primary-soft">
                <AppIcon name="profile" size={18} color="#1687A7" />
              </View>
              <TextInput
                value={beneficiaryNumber}
                onChangeText={(value: string) => setBeneficiaryNumber(value.toUpperCase())}
                placeholder="UHIA-PS-20485931"
                placeholderTextColor="#91A2AA"
                autoCapitalize="characters"
                autoCorrect={false}
                accessibilityLabel="رقم الانتفاع"
                returnKeyType="next"
                className="h-full flex-1 pr-3 text-right font-alex-semibold text-[14px] text-ink"
                style={{ writingDirection: 'ltr' }}
              />
            </View>

            <Text
              className="mb-2 mt-4 text-right font-alex-semibold text-[11px] text-[#48616F]"
              style={rtlText}
            >
              الرقم القومي
            </Text>
            <View className="h-[58px] flex-row-reverse items-center rounded-[20px] border border-line bg-[#FAFCFC] px-4">
              <View className="h-9 w-9 items-center justify-center rounded-[14px] bg-primary-soft">
                <AppIcon name="document" size={18} color="#1687A7" />
              </View>
              <TextInput
                value={nationalId}
                onChangeText={(value: string) =>
                  setNationalId(value.replace(/\D/g, '').slice(0, 14))
                }
                placeholder="أدخل الرقم القومي المكوّن من 14 رقمًا"
                placeholderTextColor="#91A2AA"
                keyboardType="number-pad"
                maxLength={14}
                accessibilityLabel="الرقم القومي"
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                className="h-full flex-1 pr-3 text-right font-alex-semibold text-[14px] tracking-[0.8px] text-ink"
                style={{ writingDirection: 'ltr' }}
              />
            </View>

            {error ? (
              <Animated.View
                entering={FadeInDown.duration(220)}
                className="mt-4 flex-row-reverse items-start rounded-[18px] bg-danger-soft px-4 py-3"
              >
                <View className="ml-2 mt-0.5">
                  <AppIcon name="info" size={17} color="#B64050" />
                </View>
                <Text
                  className="flex-1 text-right font-alex text-[11px] leading-5 text-[#9E3242]"
                  style={rtlText}
                >
                  {error}
                </Text>
              </Animated.View>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="دخول إلى تطبيق تأميني"
              onPress={handleLogin}
              disabled={loading}
              className="mt-6 overflow-hidden rounded-[20px] active:opacity-90 disabled:opacity-70"
            >
              <LinearGradient
                colors={['#1687A7', '#123A56']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  height: 58,
                  flexDirection: 'row-reverse',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <Text
                      className="ml-2 font-alex-bold text-[14px] text-white"
                      style={rtlText}
                    >
                      الدخول إلى حسابي
                    </Text>
                    <AppIcon name="forward" size={20} color="#FFFFFF" weight="medium" />
                  </>
                )}
              </LinearGradient>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="تعبئة بيانات الحساب التجريبي"
              onPress={fillDemo}
              className="mt-3 h-[52px] items-center justify-center rounded-[18px] border border-[#CBE5E7] bg-primary-soft active:opacity-75"
            >
              <Text className="font-alex-bold text-[12px] text-primary" style={rtlText}>
                استخدام الحساب التجريبي
              </Text>
            </Pressable>

            <View className="mt-5">
              <DemoNotice />
            </View>

            <View className="mt-5 flex-row-reverse items-center justify-center">
              <AppIcon name="shield" size={14} color="#7A8D96" />
              <Text className="mr-2 font-alex text-[9px] text-[#7A8D96]" style={rtlText}>
                اتصال آمن • بياناتك محمية
              </Text>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
