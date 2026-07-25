import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { PaymentCardPreview } from '@/components/PaymentCardPreview';
import { Screen } from '@/components/Screen';
import { coverage, installmentPlans } from '@/data/mockData';
import { rtlText, rtlTextCenter } from '@/constants/theme';
import { formatMoney, formatMoneyPrecise } from '@/utils/format';

type PaymentMode = 'full' | 'installment';
type PlanMonths = 3 | 6 | 12;

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function CheckoutScreen() {
  const params = useLocalSearchParams<{ mode?: string; months?: string }>();
  const requestedMonths = Number(params.months);
  const initialMonths: PlanMonths = [3, 6, 12].includes(requestedMonths)
    ? (requestedMonths as PlanMonths)
    : 3;

  const [paymentMode, setPaymentMode] = useState<PaymentMode>(
    params.mode === 'installment' ? 'installment' : 'full',
  );
  const [selectedMonths, setSelectedMonths] = useState<PlanMonths>(initialMonths);
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cvvFocused, setCvvFocused] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const selectedPlan = useMemo(
    () => installmentPlans.find((plan) => plan.months === selectedMonths)!,
    [selectedMonths],
  );
  const payableNow =
    paymentMode === 'full' ? coverage.currentDue : selectedPlan.monthlyAmount;

  const fillDemoCard = () => {
    setCardholderName('AHMED MOHAMED HASSAN');
    setCardNumber('4242 4242 4242 4242');
    setExpiry('12/29');
    setCvv('123');
    setError('');
  };

  const handlePayment = () => {
    const digits = cardNumber.replace(/\D/g, '');
    if (cardholderName.trim().length < 3) {
      setError('أدخل اسم حامل البطاقة.');
      return;
    }
    if (digits.length !== 16) {
      setError('أدخل رقم بطاقة تجريبي مكوّن من 16 رقمًا.');
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setError('أدخل تاريخ انتهاء صحيح بصيغة MM/YY.');
      return;
    }
    if (!/^\d{3}$/.test(cvv)) {
      setError('أدخل رمز CVV تجريبي مكوّن من 3 أرقام.');
      return;
    }

    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1100);
  };

  if (success) {
    return (
      <Screen>
        <AppHeader title="نتيجة الدفع" showBack={false} />
        <View className="px-5 pb-8">
          <Animated.View
            entering={FadeInDown.springify().damping(18)}
            className="items-center rounded-[30px] border border-white bg-white px-5 py-8"
            style={{
              shadowColor: '#08283D',
              shadowOffset: { width: 0, height: 14 },
              shadowOpacity: 0.08,
              shadowRadius: 24,
              elevation: 5,
            }}
          >
            <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-success-soft">
              <AppIcon name="check" size={37} color="#138467" weight="bold" />
            </View>
            <Text
              className="mt-5 text-center font-alex-bold text-[21px] text-ink"
              style={rtlTextCenter}
            >
              تمت محاكاة الدفع بنجاح
            </Text>
            <Text
              className="mt-2 text-center font-alex text-[11px] leading-6 text-muted"
              style={rtlTextCenter}
            >
              لم يتم خصم أي مبلغ حقيقي. هذه النتيجة مخصصة لعرض تجربة المستخدم فقط.
            </Text>

            <View className="mt-6 w-full rounded-[22px] bg-[#F5F9FA] px-4 py-4">
              <View className="flex-row-reverse items-center justify-between">
                <Text className="font-alex text-[10px] text-muted" style={rtlText}>
                  المبلغ التجريبي
                </Text>
                <Text className="font-alex-bold text-[14px] text-primary" style={rtlText}>
                  {formatMoneyPrecise(payableNow)}
                </Text>
              </View>
              <View className="my-3 h-px bg-line" />
              <View className="flex-row-reverse items-center justify-between">
                <Text className="font-alex text-[10px] text-muted" style={rtlText}>
                  طريقة السداد
                </Text>
                <Text className="font-alex-semibold text-[11px] text-ink" style={rtlText}>
                  {paymentMode === 'full'
                    ? 'دفع كامل بالبطاقة'
                    : `القسط الأول من ${selectedMonths} أقساط`}
                </Text>
              </View>
              <View className="my-3 h-px bg-line" />
              <View className="flex-row-reverse items-center justify-between">
                <Text className="font-alex text-[10px] text-muted" style={rtlText}>
                  الرقم المرجعي
                </Text>
                <Text className="font-alex-semibold text-[10px] text-ink">
                  DEMO-PAY-260725
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => router.replace('/(tabs)/dues')}
              className="mt-6 h-14 w-full items-center justify-center rounded-[20px] bg-primary-dark active:opacity-85"
            >
              <Text className="font-alex-bold text-[13px] text-white" style={rtlText}>
                العودة إلى المدفوعات
              </Text>
            </Pressable>
          </Animated.View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen keyboardShouldPersistTaps="handled">
      <AppHeader title="بوابة الدفع" subtitle="محاكاة آمنة لخطوات الدفع بالبطاقة" />
      <View className="px-5 pb-8">
        <View className="mb-4 flex-row-reverse items-start rounded-[18px] bg-warning-soft px-4 py-3">
          <AppIcon name="info" size={17} color="#B7791F" />
          <Text
            className="mr-2 flex-1 font-alex text-[9px] leading-5 text-[#8A642C]"
            style={rtlText}
          >
            بوابة تجريبية للعرض فقط. لا تدخل بيانات بطاقة حقيقية ولن يتم تنفيذ أي خصم.
          </Text>
        </View>

        <LinearGradient
          colors={['#08283D', '#123A56', '#176C82']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: 28, overflow: 'hidden', padding: 20 }}
        >
          <View className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-secondary opacity-[0.14]" />
          <View className="flex-row-reverse items-start justify-between">
            <View className="items-end">
              <Text className="font-alex text-[10px] text-[#BFD7E5]" style={rtlText}>
                إجمالي المستحق
              </Text>
              <Text className="mt-2 font-alex-bold text-[28px] text-white" style={rtlText}>
                {formatMoney(coverage.currentDue)}
              </Text>
              <Text className="mt-2 font-alex text-[9px] text-[#AFC8D8]" style={rtlText}>
                عن شهر أغسطس 2026
              </Text>
            </View>
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <AppIcon name="dues" size={23} color="#FFFFFF" />
            </View>
          </View>

          <View className="mt-5 rounded-[20px] border border-white/10 bg-white/[0.08] px-4 py-3">
            <View className="flex-row-reverse items-center justify-between">
              <Text className="font-alex text-[9px] text-[#BFD7E5]" style={rtlText}>
                المطلوب دفعه الآن
              </Text>
              <Text className="font-alex-bold text-[15px] text-white" style={rtlText}>
                {formatMoneyPrecise(payableNow)}
              </Text>
            </View>
            {paymentMode === 'installment' ? (
              <Text className="mt-1 font-alex text-[8px] text-[#AFC8D8]" style={rtlText}>
                القسط الأول من خطة {selectedMonths} أشهر
              </Text>
            ) : null}
          </View>
        </LinearGradient>

        <View className="mt-5">
          <Text
            className="mb-3 text-right font-alex-bold text-[13px] text-ink"
            style={rtlText}
          >
            طريقة السداد
          </Text>
          <View className="flex-row-reverse rounded-[20px] bg-[#EAF1F3] p-1.5">
            <Pressable
              onPress={() => setPaymentMode('full')}
              className={`h-12 flex-1 items-center justify-center rounded-[16px] ${
                paymentMode === 'full' ? 'bg-white' : 'bg-transparent'
              }`}
            >
              <Text
                className={`font-alex-semibold text-[11px] ${
                  paymentMode === 'full' ? 'text-primary-dark' : 'text-muted'
                }`}
                style={rtlText}
              >
                دفع كامل
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setPaymentMode('installment')}
              className={`h-12 flex-1 items-center justify-center rounded-[16px] ${
                paymentMode === 'installment' ? 'bg-white' : 'bg-transparent'
              }`}
            >
              <Text
                className={`font-alex-semibold text-[11px] ${
                  paymentMode === 'installment' ? 'text-primary-dark' : 'text-muted'
                }`}
                style={rtlText}
              >
                تقسيط
              </Text>
            </Pressable>
          </View>
        </View>

        {paymentMode === 'installment' ? (
          <Animated.View entering={FadeInDown.duration(280)} className="mt-5">
            <Text
              className="mb-3 text-right font-alex-bold text-[13px] text-ink"
              style={rtlText}
            >
              اختر مدة التقسيط
            </Text>
            <View className="flex-row-reverse gap-2">
              {installmentPlans.map((plan) => {
                const active = selectedMonths === plan.months;
                return (
                  <Pressable
                    key={plan.id}
                    onPress={() => setSelectedMonths(plan.months)}
                    className={`flex-1 items-center rounded-[20px] border px-2 py-3.5 ${
                      active ? 'border-primary bg-primary-soft' : 'border-line bg-white'
                    }`}
                  >
                    <Text
                      className={`font-alex-bold text-[16px] ${
                        active ? 'text-primary' : 'text-ink'
                      }`}
                    >
                      {plan.months}
                    </Text>
                    <Text
                      className={`mt-0.5 font-alex text-[8px] ${
                        active ? 'text-primary' : 'text-muted'
                      }`}
                      style={rtlText}
                    >
                      أشهر
                    </Text>
                    <Text
                      className={`mt-2 font-alex-semibold text-[9px] ${
                        active ? 'text-primary-dark' : 'text-muted'
                      }`}
                      numberOfLines={1}
                    >
                      {formatMoneyPrecise(plan.monthlyAmount)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </Animated.View>
        ) : null}

        <View className="mt-6">
          <Text
            className="mb-3 text-right font-alex-bold text-[13px] text-ink"
            style={rtlText}
          >
            بيانات البطاقة
          </Text>
          <PaymentCardPreview
            cardholderName={cardholderName}
            cardNumber={cardNumber}
            expiry={expiry}
            cvv={cvv}
            showBack={cvvFocused}
          />
        </View>

        <Card className="mt-4" style={{ shadowOpacity: 0.04 }}>
          <Text
            className="mb-2 text-right font-alex-semibold text-[10px] text-[#48616F]"
            style={rtlText}
          >
            اسم حامل البطاقة
          </Text>
          <TextInput
            value={cardholderName}
            onChangeText={(value) => setCardholderName(value.toUpperCase())}
            onFocus={() => setCvvFocused(false)}
            placeholder="الاسم كما هو على البطاقة"
            placeholderTextColor="#91A2AA"
            autoCapitalize="characters"
            className="h-14 rounded-[18px] border border-line bg-[#FAFCFC] px-4 text-right font-alex-medium text-[13px] text-ink"
          />

          <Text
            className="mb-2 mt-4 text-right font-alex-semibold text-[10px] text-[#48616F]"
            style={rtlText}
          >
            رقم البطاقة
          </Text>
          <TextInput
            value={cardNumber}
            onChangeText={(value) => setCardNumber(formatCardNumber(value))}
            onFocus={() => setCvvFocused(false)}
            placeholder="0000 0000 0000 0000"
            placeholderTextColor="#91A2AA"
            keyboardType="number-pad"
            maxLength={19}
            className="h-14 rounded-[18px] border border-line bg-[#FAFCFC] px-4 text-right font-alex-medium text-[14px] tracking-[1px] text-ink"
            style={{ writingDirection: 'ltr' }}
          />

          <View className="mt-4 flex-row-reverse gap-3">
            <View className="flex-1">
              <Text
                className="mb-2 text-right font-alex-semibold text-[10px] text-[#48616F]"
                style={rtlText}
              >
                تاريخ الانتهاء
              </Text>
              <TextInput
                value={expiry}
                onChangeText={(value) => setExpiry(formatExpiry(value))}
                onFocus={() => setCvvFocused(false)}
                placeholder="MM/YY"
                placeholderTextColor="#91A2AA"
                keyboardType="number-pad"
                maxLength={5}
                className="h-14 rounded-[18px] border border-line bg-[#FAFCFC] px-4 text-right font-alex-medium text-[13px] text-ink"
                style={{ writingDirection: 'ltr' }}
              />
            </View>
            <View className="flex-1">
              <Text
                className="mb-2 text-right font-alex-semibold text-[10px] text-[#48616F]"
                style={rtlText}
              >
                رمز CVV
              </Text>
              <TextInput
                value={cvv}
                onChangeText={(value) => setCvv(value.replace(/\D/g, '').slice(0, 3))}
                onFocus={() => setCvvFocused(true)}
                onBlur={() => setCvvFocused(false)}
                placeholder="•••"
                placeholderTextColor="#91A2AA"
                keyboardType="number-pad"
                secureTextEntry
                maxLength={3}
                className="h-14 rounded-[18px] border border-line bg-[#FAFCFC] px-4 text-right font-alex-medium text-[13px] text-ink"
                style={{ writingDirection: 'ltr' }}
              />
            </View>
          </View>

          <Pressable
            onPress={fillDemoCard}
            className="mt-4 h-11 items-center justify-center rounded-[16px] bg-primary-soft active:opacity-75"
          >
            <Text className="font-alex-semibold text-[10px] text-primary" style={rtlText}>
              استخدام بطاقة تجريبية
            </Text>
          </Pressable>
        </Card>

        {error ? (
          <Animated.View
            entering={FadeInDown.duration(220)}
            className="mt-4 flex-row-reverse items-start rounded-[18px] bg-danger-soft px-4 py-3"
          >
            <AppIcon name="info" size={17} color="#B64050" />
            <Text
              className="mr-2 flex-1 font-alex text-[10px] leading-5 text-[#9E3242]"
              style={rtlText}
            >
              {error}
            </Text>
          </Animated.View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="تنفيذ محاكاة الدفع"
          onPress={handlePayment}
          disabled={loading}
          className="mt-5 overflow-hidden rounded-[20px] active:opacity-90 disabled:opacity-70"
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
                  className="ml-2 font-alex-bold text-[13px] text-white"
                  style={rtlText}
                >
                  {paymentMode === 'full' ? 'تأكيد الدفع التجريبي' : 'دفع القسط الأول'}
                  {'  •  '}
                  {formatMoneyPrecise(payableNow)}
                </Text>
                <AppIcon name="shield" size={19} color="#FFFFFF" />
              </>
            )}
          </LinearGradient>
        </Pressable>

        <View className="mt-4 flex-row-reverse items-center justify-center">
          <AppIcon name="shield" size={14} color="#7A8D96" />
          <Text className="mr-2 font-alex text-[8px] text-[#7A8D96]" style={rtlText}>
            محاكاة تشفير وحماية بيانات البطاقة
          </Text>
        </View>
      </View>
    </Screen>
  );
}
