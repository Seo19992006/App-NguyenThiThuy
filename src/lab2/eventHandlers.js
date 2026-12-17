import { useState } from 'react';
import { Alert } from 'react-native';

// Custom hook gom toàn bộ xử lý sự kiện của Bài 2
export const useEventHandlers = () => {
  const [inputValue, setInputValue] = useState(''); // trạng thái cho TextInput (EditText)
  const [textValue, setTextValue] = useState(''); // trạng thái cho Text (TextView)
  const [log, setLog] = useState('Chưa có sự kiện nào');

  const handleViewClick = () => setLog('Đã nhấn vào View');
  const handleTextClick = () => setLog('Đã nhấn vào Text');
  const handleInputChange = (text) => {
    setInputValue(text);
    setLog('Đang nhập vào TextInput');
  };
  const handleTextViewClick = () => {
    setTextValue(inputValue);
    setLog('Đã cập nhật TextView');
  };
  const handleButtonClick = () => Alert.alert('Thông báo', 'Button clicked!');

  return {
    inputValue,
    textValue,
    log,
    handleViewClick,
    handleTextClick,
    handleInputChange,
    handleTextViewClick,
    handleButtonClick,
  };
};
