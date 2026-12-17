import React from 'react';
import { View, Text, FlatList, SectionList, Pressable, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { DecorCard, SectionTitle } from '../components/Pattern';
import { colors } from '../theme';

const DATA = [
  { id: '1', title: 'Item 1' },
  { id: '2', title: 'Item 2' },
  { id: '3', title: 'Item 3' },
];

const SECTION_DATA = [
  { title: 'Món chính', data: ['Phở', 'Bún chả', 'Cơm tấm'] },
  { title: 'Món tráng miệng', data: ['Chè', 'Bánh flan', 'Kem'] },
];

const FlatListSectionList = () => (
  <View style={styles.container}>
    <SectionTitle style={styles.section}>FlatList</SectionTitle>
    <DecorCard style={styles.card}>
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item, index }) => (
          <Pressable
            onPress={() => Alert.alert('Bạn đã chọn', item.title)}
            style={({ pressed }) => [styles.item, index > 0 && styles.itemBorder, pressed && styles.pressed]}
          >
            <View style={styles.bullet} />
            <Text style={styles.itemText}>{item.title}</Text>
          </Pressable>
        )}
      />
    </DecorCard>

    <SectionTitle style={styles.section}>SectionList</SectionTitle>
    <DecorCard style={[styles.card, { flex: 1 }]}>
      <SectionList
        sections={SECTION_DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => Alert.alert('Bạn đã chọn', item)} style={[styles.item, styles.itemBorder]}>
            <View style={styles.bullet} />
            <Text style={styles.itemText}>{item}</Text>
          </TouchableOpacity>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
      />
    </DecorCard>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, paddingBottom: 12 },
  section: { marginTop: 8 },
  card: { marginTop: 8, paddingHorizontal: 0, overflow: 'hidden' },
  item: { paddingVertical: 14, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 10 },
  itemBorder: { borderTopWidth: 1, borderTopColor: colors.line },
  pressed: { opacity: 0.5 },
  bullet: { width: 8, height: 8, borderRadius: 2, backgroundColor: colors.gold, transform: [{ rotate: '45deg' }] },
  itemText: { fontSize: 15, color: colors.ink },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.ink,
    backgroundColor: colors.goldSoft,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
});

export default FlatListSectionList;
