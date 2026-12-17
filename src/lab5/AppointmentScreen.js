import React from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { AppointmentLogic } from './AppointmentLogic';
import { DecorCard } from '../components/Pattern';
import { colors, radius } from '../theme';

const AppointmentScreen = () => {
  const {
    appointments, date, isDatePickerVisible, selectedAppointment, appointmentText,
    setAppointmentText, setDatePickerVisibility, handleConfirm, showDatePicker, editAppointment, deleteAppointment,
  } = AppointmentLogic();

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} value={appointmentText} onChangeText={setAppointmentText} placeholder="Nhập nội dung lịch hẹn" />
      <TouchableOpacity style={styles.pickButton} onPress={showDatePicker}>
        <Text style={styles.pickText}>{selectedAppointment ? 'Chọn lại ngày giờ' : 'Chọn ngày giờ và thêm lịch hẹn'}</Text>
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="datetime"
        date={date}
        onConfirm={handleConfirm}
        onCancel={() => setDatePickerVisibility(false)}
      />

      <FlatList
        data={appointments}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text style={styles.empty}>Chưa có lịch hẹn nào.</Text>}
        renderItem={({ item }) => (
          <DecorCard style={styles.item}>
            <View style={{ flex: 1, paddingLeft: 8 }}>
              <Text style={styles.itemTitle}>{item.text}</Text>
              <Text style={styles.itemDate}>{item.date.toLocaleString('vi-VN')}</Text>
            </View>
            <TouchableOpacity style={[styles.smallBtn, { backgroundColor: colors.goldSoft }]} onPress={() => editAppointment(item)}>
              <Text style={[styles.smallText, { color: colors.ink }]}>Sửa</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { backgroundColor: colors.danger }]} onPress={() => deleteAppointment(item.id)}>
              <Text style={[styles.smallText, { color: '#fff' }]}>Xóa</Text>
            </TouchableOpacity>
          </DecorCard>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'transparent' },
  input: { backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, padding: 12 },
  pickButton: { backgroundColor: colors.ink, padding: 14, borderRadius: radius.md, alignItems: 'center', marginVertical: 12 },
  pickText: { color: '#fff', fontWeight: '800' },
  empty: { textAlign: 'center', color: colors.muted, marginTop: 24 },
  item: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    marginHorizontal: 0, marginTop: 0, marginBottom: 10, paddingVertical: 12, paddingRight: 12,
  },
  itemTitle: { fontSize: 16, fontWeight: '700', color: colors.ink },
  itemDate: { fontSize: 13, color: colors.muted, marginTop: 3 },
  smallBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: radius.sm },
  smallText: { fontWeight: '800' },
});

export default AppointmentScreen;
