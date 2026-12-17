import { useState } from 'react';
import { Alert } from 'react-native';

// Custom hook quản lý lịch hẹn
export const AppointmentLogic = () => {
  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState(new Date());
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [appointmentText, setAppointmentText] = useState('');

  const addAppointment = (selectedDate) => {
    setAppointments((prev) => [...prev, { id: Date.now(), date: selectedDate, text: appointmentText.trim() }]);
    setAppointmentText('');
  };

  const handleConfirm = (selectedDate) => {
    setDatePickerVisibility(false);
    if (selectedAppointment) {
      // đang sửa: cập nhật lịch hẹn cũ
      setAppointments((prev) =>
        prev.map((a) => (a.id === selectedAppointment.id ? { ...a, date: selectedDate, text: appointmentText.trim() } : a))
      );
      setSelectedAppointment(null);
      setAppointmentText('');
    } else {
      addAppointment(selectedDate);
    }
    setDate(selectedDate);
  };

  const showDatePicker = () => {
    if (!appointmentText.trim()) {
      Alert.alert('Thiếu nội dung', 'Hãy nhập nội dung lịch hẹn trước khi chọn ngày giờ.');
      return;
    }
    setDatePickerVisibility(true);
  };

  const editAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setDate(appointment.date);
    setAppointmentText(appointment.text);
    setDatePickerVisibility(true);
  };

  const deleteAppointment = (id) => setAppointments((prev) => prev.filter((a) => a.id !== id));

  return {
    appointments, date, isDatePickerVisible, selectedAppointment, appointmentText,
    setAppointmentText, setDatePickerVisibility, handleConfirm, showDatePicker, editAppointment, deleteAppointment,
  };
};
