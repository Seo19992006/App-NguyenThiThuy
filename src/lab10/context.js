import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export const lightColors = {
  bg: '#F2F4F9',
  card: '#FFFFFF',
  text: '#0F1B3D',
  sub: '#6A7391',
  primary: '#0F1B3D',
  accent: '#E0A526',
  border: '#E4E8F1',
};

export const darkColors = {
  bg: '#0D1326',
  card: '#17203C',
  text: '#F4F6FC',
  sub: '#9CA7C7',
  primary: '#E0A526',
  accent: '#E0A526',
  border: '#2A365D',
};

export function AppProvider({ children }) {
  const [dark, setDark] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Nguyễn Thị Thùy',
    age: '20',
    className: '24AI111',
    studentId: '124001851',
    bio: 'Sinh viên Đại học Lạc Hồng',
  });
  const colors = dark ? darkColors : lightColors;

  return (
    <AppContext.Provider value={{ dark, toggleDark: () => setDark((d) => !d), colors, profile, setProfile }}>
      {children}
    </AppContext.Provider>
  );
}
