export function formatMoney(value: number) {
  return `${new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(value)} ج.م`;
}

export function formatMoneyPrecise(value: number) {
  return `${new Intl.NumberFormat('ar-EG', {
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value)} ج.م`;
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(value);
}

export function requestProgress(completed: number, total: number) {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((completed / total) * 100));
}

export function statusTone(status: string) {
  if (['مكتمل', 'مسدد', 'فعّالة', 'تم الحل', 'مغلقة', 'تمت الموافقة'].includes(status)) {
    return { bg: '#E8F7F1', text: '#138467' };
  }
  if (['مرفوض', 'ملغي', 'متأخر'].includes(status)) {
    return { bg: '#FDEEF0', text: '#B64050' };
  }
  if (
    [
      'بانتظار الموافقة',
      'مستحق',
      'قيد التنفيذ',
      'تحت الفحص',
      'تم التصعيد',
      'تم تحديد الموعد',
    ].includes(status)
  ) {
    return { bg: '#FFF7E8', text: '#B97712' };
  }
  return { bg: '#E9F7FA', text: '#1687A7' };
}
