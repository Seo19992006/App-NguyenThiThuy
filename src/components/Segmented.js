import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, Animated, StyleSheet } from 'react-native';
import { colors, radius, shadow } from '../theme';

// Thanh chọn bài, có nền trượt, nổi lên đè lên phần Hero
export default function Segmented({ options, value, onChange }) {
  const [w, setW] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const idx = options.indexOf(value);

  useEffect(() => {
    if (w) Animated.spring(x, { toValue: idx * (w / options.length), bounciness: 6, useNativeDriver: true }).start();
  }, [idx, w]);

  return (
    <View style={styles.wrap} onLayout={(e) => setW(e.nativeEvent.layout.width - 8)}>
      {w > 0 && (
        <Animated.View style={[styles.thumb, { width: w / options.length, transform: [{ translateX: x }] }]} />
      )}
      {options.map((opt) => (
        <Pressable key={opt} onPress={() => onChange(opt)} style={styles.item}>
          <Text style={[styles.text, opt === value && styles.textActive]}>{opt}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row', backgroundColor: colors.surface, borderRadius: radius.lg,
    padding: 4, marginHorizontal: 16, marginTop: -26, marginBottom: 8, ...shadow,
  },
  thumb: { position: 'absolute', left: 4, top: 4, bottom: 4, borderRadius: radius.md, backgroundColor: colors.ink },
  item: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  text: { color: colors.muted, fontWeight: '700', fontSize: 13 },
  textActive: { color: '#fff' },
});
