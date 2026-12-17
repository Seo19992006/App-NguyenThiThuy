import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  top100StudentsByAvgPoint,
  top10StudentsByAvgTraningPoint,
} from './studentStatistics';
import { DecorCard, SectionTitle, Diamonds } from '../components/Pattern';
import { colors } from '../theme';

function RankList({ title, data, field, unit }) {
  return (
    <View style={styles.section}>
      <SectionTitle style={styles.sectionTitle}>{title}</SectionTitle>
      <DecorCard style={styles.card}>
        {data.map((s, index) => (
          <View key={s.mssv} style={[styles.row, index > 0 && styles.rowBorder]}>
            <View
              style={[
                styles.badge,
                index === 0 && styles.badgeTop,
                index === 1 && styles.badgeSecond,
                index === 2 && styles.badgeThird,
              ]}
            >
              {index === 0 ? (
                <Ionicons name="trophy" size={15} color={colors.ink} />
              ) : (
                <Text style={[styles.badgeText, index < 3 && styles.badgeTextTop]}>{index + 1}</Text>
              )}
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{s.name}</Text>
              <Text style={styles.mssv}>{s.mssv}</Text>
            </View>
            <Text style={styles.point}>
              {s[field]}
              <Text style={styles.unit}> {unit}</Text>
            </Text>
          </View>
        ))}
      </DecorCard>
    </View>
  );
}

export default function StudentRanking() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <RankList
        title="Điểm số cao xuống thấp"
        data={top100StudentsByAvgPoint}
        field="avgPoint"
        unit="điểm"
      />
      <RankList
        title="Điểm rèn luyện cao xuống thấp"
        data={top10StudentsByAvgTraningPoint}
        field="avgTraningPoint"
        unit="điểm"
      />
      <View style={styles.noteWrap}>
        <Diamonds style={{ position: 'relative' }} count={3} color="rgba(15,27,61,0.15)" />
        <Text style={styles.note}>Sinh viên có trạng thái "fail" đã được loại khỏi cả hai danh sách.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 20 },
  section: { marginTop: 4 },
  sectionTitle: { marginHorizontal: 16, marginTop: 12 },
  card: { marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12, paddingLeft: 8 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.line },
  badge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTop: { backgroundColor: colors.gold },
  badgeSecond: { backgroundColor: '#F3D89A' },
  badgeThird: { backgroundColor: '#EBD9C8' },
  badgeText: { fontWeight: '700', color: colors.muted },
  badgeTextTop: { color: colors.ink },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '600', color: colors.ink },
  mssv: { fontSize: 12, color: colors.muted, marginTop: 2 },
  point: { fontSize: 18, fontWeight: '800', color: colors.ink },
  unit: { fontSize: 12, fontWeight: '500', color: colors.muted },
  noteWrap: { alignItems: 'center', marginTop: 16, gap: 8 },
  note: { fontSize: 12, color: colors.muted, textAlign: 'center', paddingHorizontal: 24 },
});
