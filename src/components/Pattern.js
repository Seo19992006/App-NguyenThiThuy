import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, shadow } from '../theme';

export function Rings({ style, color = 'rgba(224,165,38,0.35)', count = 5, step = 34 }) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', width: 0, height: 0 }, style]}>
      {Array.from({ length: count }).map((_, i) => {
        const size = step * (i + 1) * 2;
        return (
          <View
            key={i}
            style={{
              position: 'absolute',
              width: size,
              height: size,
              borderRadius: size / 2,
              left: -size / 2,
              top: -size / 2,
              borderWidth: 1.5,
              borderColor: color,
            }}
          />
        );
      })}
    </View>
  );
}

export function DotGrid({ style, rows = 5, cols = 9, gap = 13, color = 'rgba(255,255,255,0.25)' }) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute' }, style]}>
      {Array.from({ length: rows }).map((_, r) => (
        <View key={r} style={{ flexDirection: 'row', marginBottom: gap }}>
          {Array.from({ length: cols }).map((_, c) => (
            <View
              key={c}
              style={{ width: 3, height: 3, borderRadius: 2, marginRight: gap, backgroundColor: color }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

export function Stripes({ style, height = 110, color = colors.gold }) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', flexDirection: 'row' }, style]}>
      {[0, 1, 2].map((i) => (
        <View
          key={i}
          style={{
            width: 9,
            height,
            marginRight: 8,
            borderRadius: 2,
            backgroundColor: color,
            opacity: 0.85 - i * 0.28,
            transform: [{ skewX: '-28deg' }],
          }}
        />
      ))}
    </View>
  );
}

export function SoftOrb({ size = 120, color = 'rgba(224,165,38,0.18)', style }) {
  return (
    <View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
}

export function Diamonds({ style, count = 6, color = 'rgba(224,165,38,0.22)' }) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', flexDirection: 'row', gap: 10 }, style]}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={{
            width: 8,
            height: 8,
            backgroundColor: color,
            transform: [{ rotate: '45deg' }],
            opacity: 1 - i * 0.12,
          }}
        />
      ))}
    </View>
  );
}

// Họa tiết lấp lánh (ngôi sao chữ thập + chấm tròn)
export function Sparkles({ style, color = 'rgba(224,165,38,0.55)', size = 12 }) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', width: size * 2.4, height: size * 2 }, style]}>
      <View style={{ position: 'absolute', left: size * 0.5, top: 0, width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ position: 'absolute', width: 2, height: size, borderRadius: 1, backgroundColor: color }} />
        <View style={{ position: 'absolute', width: size, height: 2, borderRadius: 1, backgroundColor: color }} />
      </View>
      <View
        style={{
          position: 'absolute',
          right: 2,
          bottom: 2,
          width: Math.max(4, size * 0.45),
          height: Math.max(4, size * 0.45),
          borderRadius: 99,
          backgroundColor: color,
          opacity: 0.75,
        }}
      />
      <View
        style={{
          position: 'absolute',
          left: 0,
          bottom: size * 0.35,
          width: Math.max(3, size * 0.3),
          height: Math.max(3, size * 0.3),
          borderRadius: 99,
          backgroundColor: color,
          opacity: 0.55,
        }}
      />
    </View>
  );
}

// Khung góc mảnh trang trí cho card / banner
export function CornerFrame({ style, color = 'rgba(224,165,38,0.35)', size = 16 }) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', width: size, height: size }, style]}>
      <View style={{ position: 'absolute', top: 0, right: 0, width: size, height: 2, borderRadius: 1, backgroundColor: color }} />
      <View style={{ position: 'absolute', top: 0, right: 0, width: 2, height: size, borderRadius: 1, backgroundColor: color }} />
    </View>
  );
}

export function SectionTitle({ children, style }) {
  return (
    <View style={[styles.sectionRow, style]}>
      <View style={styles.sectionDash} />
      <Text style={styles.sectionText}>{children}</Text>
      <View style={styles.sectionLine} />
      <Diamonds style={{ position: 'relative' }} count={4} color="rgba(224,165,38,0.45)" />
    </View>
  );
}

export function DecorCard({ children, style }) {
  return (
    <View style={[styles.decorCard, style]}>
      <View style={styles.accentBar} />
      <SoftOrb size={96} color="rgba(224,165,38,0.1)" style={{ right: -28, top: -36 }} />
      <DotGrid style={{ right: 12, bottom: 8 }} rows={2} cols={3} gap={8} color="rgba(15,27,61,0.06)" />
      {children}
    </View>
  );
}

export function ScreenCanvas({ children, style }) {
  return (
    <View style={[styles.canvas, style]}>
      <Rings style={{ top: 28, right: -24 }} color="rgba(224,165,38,0.16)" count={4} step={42} />
      <Rings style={{ bottom: 70, left: -36 }} color="rgba(15,27,61,0.07)" count={3} step={48} />
      <DotGrid style={{ top: 16, left: 10 }} rows={5} cols={4} gap={16} color="rgba(15,27,61,0.07)" />
      <SoftOrb size={180} color="rgba(224,165,38,0.09)" style={{ bottom: -50, right: -40 }} />
      <SoftOrb size={110} color="rgba(15,27,61,0.04)" style={{ top: '42%', left: -45 }} />
      <Sparkles style={{ top: 120, right: 24 }} color="rgba(224,165,38,0.38)" size={14} />
      <Sparkles style={{ bottom: 130, left: 26 }} color="rgba(15,27,61,0.14)" size={11} />
      <View style={styles.canvasBody}>{children}</View>
    </View>
  );
}

export function Hero({ title, subtitle, children, color, badgeText = 'LHU' }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.hero, { paddingTop: insets.top + 18 }, color && { backgroundColor: color }]}>
      <SoftOrb size={200} color="rgba(224,165,38,0.17)" style={{ top: -80, left: -55 }} />
      <SoftOrb size={150} color="rgba(255,255,255,0.06)" style={{ bottom: -45, right: 35 }} />
      <SoftOrb size={86} color="rgba(255,255,255,0.07)" style={{ bottom: 22, left: 100 }} />
      <Rings style={{ top: -10, right: -10 }} />
      <DotGrid style={{ left: 18, bottom: 34 }} rows={3} cols={7} />
      <Stripes style={{ right: 26, top: insets.top + 8 }} />
      <Diamonds style={{ right: 88, bottom: 18 }} />
      <Sparkles style={{ right: 112, top: insets.top + 22 }} color="rgba(224,165,38,0.75)" size={13} />
      <View style={styles.badge}>
        <View style={styles.badgeDot} />
        <Text style={styles.badgeText}>{badgeText}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { flex: 1, backgroundColor: colors.bg, overflow: 'hidden' },
  canvasBody: { flex: 1, zIndex: 1 },
  hero: {
    backgroundColor: colors.ink,
    paddingHorizontal: 22,
    paddingBottom: 46,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(224,165,38,0.45)',
    overflow: 'hidden',
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(224,165,38,0.18)',
    borderWidth: 1,
    borderColor: colors.gold,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10,
  },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.gold },
  badgeText: { color: colors.gold, fontWeight: '800', fontSize: 11, letterSpacing: 1.4 },
  title: { fontSize: 30, fontWeight: '800', color: '#fff', letterSpacing: 0.3 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.74)', marginTop: 4, maxWidth: '76%' },
  sectionRow: { flexDirection: 'row', alignItems: 'center', marginTop: 22, marginHorizontal: 20, gap: 10 },
  sectionDash: { width: 7, height: 20, borderRadius: 4, backgroundColor: colors.gold },
  sectionText: { fontSize: 18, fontWeight: '800', color: colors.ink },
  sectionLine: { flex: 1, height: 1, backgroundColor: colors.line, marginHorizontal: 4 },
  decorCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginHorizontal: 16,
    paddingHorizontal: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'rgba(15,27,61,0.06)',
    overflow: 'hidden',
    ...shadow,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 14,
    bottom: 14,
    width: 4,
    borderRadius: 4,
    backgroundColor: colors.gold,
  },
});
