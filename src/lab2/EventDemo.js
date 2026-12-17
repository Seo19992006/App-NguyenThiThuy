import React from 'react';
import { ScrollView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useEventHandlers } from './eventHandlers';
import { DecorCard, SectionTitle, SoftOrb, Stripes } from '../components/Pattern';
import { colors, radius } from '../theme';

export default function EventDemo() {
  const {
    inputValue,
    textValue,
    log,
    handleViewClick,
    handleTextClick,
    handleInputChange,
    handleTextViewClick,
    handleButtonClick,
  } = useEventHandlers();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <SectionTitle style={{ marginHorizontal: 0, marginTop: 8 }}>Xử lý sự kiện onClick</SectionTitle>

      <Pressable onPress={handleViewClick} style={styles.box}>
        <Stripes style={{ right: 12, top: -24 }} height={72} />
        <Text style={styles.boxText}>Nhấn vào đây để xử lý sự kiện View</Text>
      </Pressable>

      <Text style={styles.link} onPress={handleTextClick}>
        Nhấn vào đây để xử lý sự kiện Text
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập thông tin tại đây..."
        value={inputValue}
        onChangeText={handleInputChange}
      />

      <DecorCard style={styles.textView}>
        <SoftOrb size={70} color="rgba(224,165,38,0.22)" style={{ right: -16, bottom: -20 }} />
        <Text style={styles.textViewLabel}>Giá trị TextView</Text>
        <Text style={styles.textViewValue}>{textValue || 'Chưa có giá trị'}</Text>
      </DecorCard>

      <Pressable style={styles.btnInk} onPress={handleButtonClick}>
        <Text style={styles.btnInkText}>Nhấn vào đây</Text>
      </Pressable>
      <Pressable style={styles.btnGold} onPress={handleTextViewClick}>
        <Text style={styles.btnGoldText}>Cập nhật TextView</Text>
      </Pressable>

      <View style={styles.logBar}>
        <View style={styles.logDot} />
        <Text style={styles.logText}>Sự kiện gần nhất: {log}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingTop: 0, gap: 14 },
  box: {
    backgroundColor: colors.surface, borderRadius: radius.md, padding: 16,
    borderWidth: 1, borderColor: colors.line, overflow: 'hidden',
  },
  boxText: { color: colors.ink, fontSize: 15, fontWeight: '600' },
  link: { color: colors.ink, fontSize: 15, textDecorationLine: 'underline', paddingVertical: 4 },
  input: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line,
    borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15,
  },
  textView: { marginHorizontal: 0, marginTop: 0, paddingVertical: 14, backgroundColor: colors.goldSoft },
  textViewLabel: { fontSize: 12, color: colors.muted, paddingLeft: 8 },
  textViewValue: { fontSize: 18, fontWeight: '700', color: colors.ink, marginTop: 4, paddingLeft: 8 },
  btnInk: { backgroundColor: colors.ink, borderRadius: radius.md, paddingVertical: 13, alignItems: 'center' },
  btnInkText: { color: '#fff', fontWeight: '800' },
  btnGold: { backgroundColor: colors.gold, borderRadius: radius.md, paddingVertical: 13, alignItems: 'center' },
  btnGoldText: { color: colors.ink, fontWeight: '800' },
  logBar: {
    backgroundColor: colors.ink, borderRadius: radius.md, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  logDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.gold },
  logText: { color: '#fff', fontSize: 13, flex: 1 },
});
