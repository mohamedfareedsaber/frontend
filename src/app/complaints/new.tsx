import { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { AppHeader } from '@/components/AppHeader';
import { AppIcon } from '@/components/AppIcon';
import { Card } from '@/components/Card';
import { FilterChip } from '@/components/FilterChip';
import { Screen } from '@/components/Screen';
import { rtlText, rtlTextCenter } from '@/constants/theme';

const categories = [
  'تأخر موافقة',
  'مقدم خدمة',
  'مساهمة مالية',
  'التسجيل',
  'تحديث بيانات',
  'أخرى',
] as const;

export default function NewComplaintScreen() {
  const [category, setCategory] = useState<(typeof categories)[number]>('تأخر موافقة');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    if (title.trim().length < 5 || description.trim().length < 15) {
      Alert.alert('بيانات غير مكتملة', 'يرجى إدخال عنوان واضح ووصف لا يقل عن 15 حرفًا.');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Screen>
        <AppHeader title="تم إرسال الطلب" />
        <View className="flex-1 items-center justify-center px-5 pt-16">
          <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-success-soft">
            <AppIcon name="check" size={34} color="#138467" />
          </View>
          <Text
            className="mt-5 text-center font-alex-bold text-[22px] text-ink"
            style={rtlTextCenter}
          >
            تم استلام طلبك التجريبي
          </Text>
          <Text
            className="mt-2 text-center font-alex text-[12px] leading-6 text-muted"
            style={rtlTextCenter}
          >
            رقم المتابعة: CMP-DEMO-2026-00621
          </Text>
          <Text
            className="mt-1 text-center font-alex text-[11px] leading-6 text-[#81909C]"
            style={rtlTextCenter}
          >
            في النسخة الحقيقية ستصل تحديثات الحالة عبر الإشعارات.
          </Text>
          <Pressable
            onPress={() => router.replace('/complaints')}
            className="mt-7 h-[52px] w-full items-center justify-center rounded-2xl bg-primary-dark active:opacity-80"
          >
            <Text className="font-alex-bold text-[13px] text-white" style={rtlText}>
              العودة إلى الشكاوى
            </Text>
          </Pressable>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader title="تقديم شكوى جديدة" subtitle="أدخل تفاصيل واضحة لتسهيل المراجعة" />
      <View className="px-5">
        <Text
          className="mb-2 text-right font-alex-bold text-[12px] text-[#425D70]"
          style={rtlText}
        >
          تصنيف الطلب
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ flexDirection: 'row-reverse', paddingBottom: 14 }}
        >
          {categories.map((item) => (
            <FilterChip
              key={item}
              label={item}
              active={category === item}
              onPress={() => setCategory(item)}
            />
          ))}
        </ScrollView>

        <Text
          className="mb-2 text-right font-alex-bold text-[12px] text-[#425D70]"
          style={rtlText}
        >
          عنوان مختصر
        </Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="مثال: تأخر الرد على طلب الأشعة"
          placeholderTextColor="#98A7B2"
          className="h-14 rounded-2xl border border-[#D7E3EA] bg-white px-4 text-right font-alex-bold text-[14px] text-ink"
          style={{ writingDirection: 'rtl' }}
        />

        <Text
          className="mb-2 mt-5 text-right font-alex-bold text-[12px] text-[#425D70]"
          style={rtlText}
        >
          وصف المشكلة
        </Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="اشرح المشكلة وتاريخ حدوثها وما الإجراء الذي تحتاجه..."
          placeholderTextColor="#98A7B2"
          multiline
          textAlignVertical="top"
          className="min-h-[150px] rounded-2xl border border-[#D7E3EA] bg-white px-4 py-4 text-right text-[13px] leading-6 text-ink"
          style={{ writingDirection: 'rtl' }}
        />

        <Text
          className="mb-2 mt-5 text-right font-alex-bold text-[12px] text-[#425D70]"
          style={rtlText}
        >
          المرفقات
        </Text>
        <Pressable
          onPress={() =>
            Alert.alert(
              'نسخة تجريبية',
              'إضافة المرفقات ستُربط بخدمة رفع الملفات في النظام الخلفي.',
            )
          }
          className="h-14 flex-row-reverse items-center justify-center rounded-2xl border border-dashed border-[#9EC6D9] bg-[#EAF7FB] active:opacity-75"
        >
          <AppIcon name="plus" size={20} color="#1687A7" />
          <Text className="mr-2 font-alex-bold text-[12px] text-primary" style={rtlText}>
            إضافة صورة أو مستند
          </Text>
        </Pressable>

        <Card className="mt-5 bg-warning-soft" style={{ shadowOpacity: 0 }}>
          <Text className="font-alex text-[10px] leading-5 text-[#8A642C]" style={rtlText}>
            تأكد من عدم إدخال أي بيانات صحية حقيقية داخل النسخة التجريبية.
          </Text>
        </Card>

        <Pressable
          onPress={submit}
          className="mt-5 h-14 flex-row-reverse items-center justify-center rounded-2xl bg-primary-dark active:opacity-80"
        >
          <Text className="ml-2 font-alex-bold text-[14px] text-white" style={rtlText}>
            إرسال الطلب
          </Text>
          <AppIcon name="forward" size={23} color="#FFFFFF" />
        </Pressable>
      </View>
    </Screen>
  );
}
