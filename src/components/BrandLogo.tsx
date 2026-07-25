import { Image, View } from 'react-native';

export function BrandLogo({
  inverse = false,
  compact = false,
}: {
  inverse?: boolean;
  compact?: boolean;
}) {
  return (
    <View
      accessibilityLabel="شعار EasyLink"
      className={`items-center justify-center overflow-hidden border bg-white ${
        inverse ? 'border-white/20' : 'border-line'
      } ${compact ? 'h-11 w-14 rounded-2xl' : 'h-[86px] w-[128px] rounded-[24px]'}`}
    >
      <Image
        source={
          compact
            ? require('../../assets/images/easylink-mark.png')
            : require('../../assets/images/easylink-logo-trimmed.png')
        }
        resizeMode="contain"
        className={compact ? 'h-9 w-10' : 'h-[76px] w-[118px]'}
      />
    </View>
  );
}
