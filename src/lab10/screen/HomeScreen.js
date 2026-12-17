import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, Platform } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Menu, MenuTrigger, MenuOptions, MenuOption } from 'react-native-popup-menu';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context';
import { DecorCard, Diamonds, Sparkles } from '../../components/Pattern';
import { colors as lhu, radius } from '../../theme';

const TU_VI = [
  'Hôm nay may mắn mỉm cười, hãy mạnh dạn bắt đầu việc mới.',
  'Cẩn thận với các mối quan hệ, có thể có hiểu lầm.',
  'Tài lộc khởi sắc, nên đầu tư cho việc học.',
  'Một người bạn cũ sẽ mang đến tin vui cho bạn.',
  'Sức khỏe cần chú ý, hãy nghỉ ngơi hợp lý.',
  'Công việc thuận lợi, được quý nhân giúp đỡ.',
  'Nên kiên nhẫn, mọi chuyện sẽ ổn thỏa vào buổi chiều.',
];
const tuVi = (date) => TU_VI[date.split('-').reduce((a, n) => a + parseInt(n, 10), 0) % TU_VI.length];
const today = () => new Date().toISOString().slice(0, 10);

export default function HomeScreen() {
  const { colors, dark } = useApp();
  const [selected, setSelected] = useState(today());
  const [events, setEvents] = useState({});
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);

  const dayEvents = events[selected] || [];

  const marked = useMemo(() => {
    const m = {};
    Object.keys(events).forEach((d) => {
      if (events[d].length) m[d] = { marked: true, dotColor: lhu.gold };
    });
    m[selected] = { ...(m[selected] || {}), selected: true, selectedColor: lhu.ink, selectedTextColor: lhu.gold };
    return m;
  }, [events, selected]);

  const save = () => {
    const t = text.trim();
    if (!t) {
      const msg = 'Nhập mô tả sự kiện';
      if (Platform.OS === 'web') typeof window !== 'undefined' && window.alert(msg);
      else Alert.alert('Lỗi', msg);
      return;
    }
    setEvents((prev) => {
      const list = prev[selected] || [];
      const next = editingId
        ? list.map((e) => (e.id === editingId ? { ...e, text: t } : e))
        : [...list, { id: Date.now().toString(), text: t }];
      return { ...prev, [selected]: next };
    });
    setText('');
    setEditingId(null);
  };

  const remove = (id) =>
    setEvents((prev) => ({ ...prev, [selected]: (prev[selected] || []).filter((e) => e.id !== id) }));

  const renderMenuOptions = (e) => (
    <MenuOptions>
      <MenuOption
        onSelect={() => {
          setEditingId(e.id);
          setText(e.text);
        }}
        text="✏️  Sửa"
      />
      <MenuOption onSelect={() => remove(e.id)} text="🗑️  Xóa" />
    </MenuOptions>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: 'transparent' }}
      contentContainerStyle={{ paddingBottom: 28 }}
      keyboardShouldPersistTaps="handled"
    >
      <DecorCard style={[s.calCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Calendar
          key={dark ? 'dark' : 'light'}
          current={selected}
          markedDates={marked}
          onDayPress={(d) => {
            setSelected(d.dateString);
            setEditingId(null);
            setText('');
          }}
          theme={{
            calendarBackground: colors.card,
            dayTextColor: colors.text,
            monthTextColor: colors.text,
            textSectionTitleColor: colors.sub,
            todayTextColor: lhu.gold,
            arrowColor: colors.primary,
            selectedDayBackgroundColor: lhu.ink,
            selectedDayTextColor: lhu.gold,
            textDisabledColor: dark ? '#444e6b' : '#ccc',
          }}
          style={{ borderRadius: 12 }}
        />
      </DecorCard>

      <DecorCard style={[s.tuviCard, { backgroundColor: dark ? '#241e18' : lhu.goldSoft, borderColor: lhu.goldBorder }]}>
        <Sparkles style={{ right: 14, top: 10 }} color={lhu.gold} size={11} />
        <View style={{ paddingLeft: 8 }}>
          <Text style={[s.h, { color: colors.text }]}>Ngày đã chọn: {selected}</Text>
          <Text style={[s.tuvi, { color: dark ? lhu.gold : '#9c4e00' }]}>Tử Vi: {tuVi(selected)}</Text>
        </View>
      </DecorCard>

      <DecorCard style={[s.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <TextInput
          style={[s.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.bg }]}
          placeholder="Nhập mô tả sự kiện..."
          placeholderTextColor={colors.sub}
          value={text}
          onChangeText={setText}
          multiline
        />
        <TouchableOpacity style={s.btn} onPress={save} activeOpacity={0.85}>
          <Ionicons name={editingId ? 'checkmark-circle' : 'add-circle'} size={18} color={lhu.gold} />
          <Text style={s.btnText}>{editingId ? 'Cập Nhật Sự Kiện' : 'Thêm Sự Kiện'}</Text>
        </TouchableOpacity>
      </DecorCard>

      {dayEvents.length > 0 && (
        <View style={s.hintRow}>
          <Diamonds style={{ position: 'relative' }} count={3} color="rgba(224,165,38,0.45)" />
          <Text style={{ color: colors.sub, fontSize: 12.5 }}>Nhấn giữ (hoặc chạm ⋮) vào sự kiện để Sửa / Xóa</Text>
        </View>
      )}

      {dayEvents.map((e) => (
        <DecorCard key={e.id} style={[s.eventCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={s.eventRow}>
            <Menu style={{ flex: 1 }}>
              <MenuTrigger triggerOnLongPress customStyles={{ TriggerTouchableComponent: TouchableOpacity }}>
                <View style={s.eventMain}>
                  <View style={s.eventDot} />
                  <Text style={[s.eventText, { color: colors.text }]}>{e.text}</Text>
                </View>
              </MenuTrigger>
              {renderMenuOptions(e)}
            </Menu>
            <Menu>
              <MenuTrigger>
                <Ionicons name="ellipsis-vertical" size={18} color={colors.sub} style={{ padding: 4 }} />
              </MenuTrigger>
              {renderMenuOptions(e)}
            </Menu>
          </View>
        </DecorCard>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  calCard: { marginTop: 10, paddingVertical: 8, paddingHorizontal: 10 },
  tuviCard: { marginTop: 12, paddingVertical: 12, paddingRight: 16 },
  h: { fontSize: 15, fontWeight: '800' },
  tuvi: { marginTop: 4, fontSize: 13.5, fontWeight: '600', lineHeight: 19 },
  formCard: { marginTop: 12, paddingVertical: 14, paddingRight: 16 },
  input: {
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: 12,
    minHeight: 60,
    textAlignVertical: 'top',
    marginLeft: 8,
  },
  btn: {
    backgroundColor: lhu.ink,
    padding: 12,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
    marginLeft: 8,
  },
  btnText: { color: '#fff', fontWeight: '800' },
  hintRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 18, marginTop: 14 },
  eventCard: { marginTop: 10, paddingVertical: 12, paddingRight: 12 },
  eventRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 8 },
  eventMain: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 2 },
  eventDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: lhu.gold },
  eventText: { flex: 1, fontSize: 15, fontWeight: '700' },
});
