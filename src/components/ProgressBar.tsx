import { View } from 'react-native';

export function ProgressBar({
  value,
  color = '#1687A7',
  track = '#E3EDF2',
  height = 8,
}: {
  value: number;
  color?: string;
  track?: string;
  height?: number;
}) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <View
      className="w-full overflow-hidden rounded-full"
      style={{ backgroundColor: track, height }}
    >
      <View
        className="h-full rounded-full"
        style={{ backgroundColor: color, width: `${safe}%` }}
      />
    </View>
  );
}
