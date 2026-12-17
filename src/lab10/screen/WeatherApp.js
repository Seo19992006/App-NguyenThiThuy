import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Modal,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import { WEATHER_API_KEY, CITIES } from '../config';
import { useNetworkStatus, notify } from './networkStatus';
import { Rings, Sparkles } from '../../components/Pattern';
import { colors as lhu, radius } from '../../theme';

const BG = { uri: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=900' };
const KEY_STORAGE = 'lab10_weather_key';

export default function WeatherApp() {
  const isOnline = useNetworkStatus();
  const [city, setCity] = useState(CITIES[0]);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [customKey, setCustomKey] = useState('');
  const [keyModal, setKeyModal] = useState(false);
  const [draftKey, setDraftKey] = useState('');

  useEffect(() => {
    AsyncStorage.getItem(KEY_STORAGE)
      .then((k) => {
        if (k) {
          setCustomKey(k);
          setDraftKey(k);
        }
      })
      .catch(() => {});
  }, []);

  const activeKey =
    customKey.trim() ||
    (WEATHER_API_KEY && WEATHER_API_KEY !== 'DAN_API_KEY_WEATHERAPI_VAO_DAY' ? WEATHER_API_KEY : '');

  const fetchWeather = useCallback(async () => {
    if (!isOnline) {
      setError('Không có kết nối mạng, không thể lấy dữ liệu thời tiết.');
      return;
    }
    if (!activeKey) {
      setError('Chưa có WeatherAPI key. Hãy bấm nút "API Key" ở góc hoặc dán WEATHER_API_KEY vào src/lab10/config.js.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const url = `https://api.weatherapi.com/v1/forecast.json?key=${activeKey}&q=${city.q}&days=3&lang=vi`;
      const res = await axios.get(url, { timeout: 10000 });
      setData(res.data);
    } catch (e) {
      const msg = e.response?.data?.error?.message || e.message;
      setError(`Không thể lấy dữ liệu thời tiết: ${msg}`);
      notify('Lỗi thời tiết', 'Không thể lấy dữ liệu thời tiết');
    } finally {
      setLoading(false);
    }
  }, [city, isOnline, activeKey]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  const saveKey = async () => {
    const k = draftKey.trim();
    setCustomKey(k);
    if (k) await AsyncStorage.setItem(KEY_STORAGE, k);
    else await AsyncStorage.removeItem(KEY_STORAGE);
    setKeyModal(false);
  };

  const cur = data?.current;

  return (
    <ImageBackground source={BG} style={s.bg} imageStyle={{ opacity: 0.92 }}>
      <View style={s.scrim} />
      <ScrollView contentContainerStyle={s.content}>
        <View style={s.topRow}>
          <Text style={s.title}>Weather Forecast</Text>
          <TouchableOpacity style={s.keyBtn} onPress={() => setKeyModal(true)}>
            <Ionicons name="key-outline" size={14} color={lhu.gold} />
            <Text style={s.keyText}>{activeKey ? 'Key OK' : 'API Key'}</Text>
          </TouchableOpacity>
        </View>

        <View style={[s.banner, { backgroundColor: isOnline ? 'rgba(232,246,238,0.92)' : 'rgba(253,236,236,0.92)' }]}>
          <Ionicons name={isOnline ? 'wifi' : 'cloud-offline'} size={18} color={isOnline ? lhu.success : lhu.danger} />
          <Text style={{ color: isOnline ? lhu.success : lhu.danger, fontWeight: '800', fontSize: 15 }}>
            {isOnline ? 'You are online!' : 'You are offline!'}
          </Text>
        </View>

        <View style={s.tabs}>
          {CITIES.map((c) => {
            const on = city.q === c.q;
            return (
              <TouchableOpacity key={c.q} onPress={() => setCity(c)} style={[s.tab, on && s.tabOn]}>
                <Text style={{ color: on ? lhu.gold : lhu.ink, fontWeight: '800' }}>{c.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={s.card}>
          <Rings color="rgba(224,165,38,0.22)" count={2} step={36} style={{ top: 20, right: 20 }} />
          <Sparkles style={{ top: 12, left: 16 }} color={lhu.gold} size={11} />
          {loading && <ActivityIndicator size="large" color={lhu.ink} style={{ marginVertical: 16 }} />}
          {!loading && error && <Text style={s.error}>{error}</Text>}
          {!loading && !error && cur && (
            <>
              <Text style={s.city}>Weather in {city.label}</Text>
              <Text style={s.temp}>{cur.temp_c} °C</Text>
              <Text style={s.line}>{cur.condition.text}</Text>
              <Text style={s.sub}>
                Humidity: {cur.humidity}% · Wind: {cur.wind_kph} km/h
              </Text>
              <Image source={{ uri: 'https:' + cur.condition.icon }} style={{ width: 78, height: 78, alignSelf: 'center', marginVertical: 6 }} />
              <View style={s.forecastBox}>
                {data.forecast.forecastday.map((d) => (
                  <View key={d.date} style={s.fRow}>
                    <Text style={{ flex: 1, color: lhu.ink, fontWeight: '700' }}>{d.date}</Text>
                    <Image source={{ uri: 'https:' + d.day.condition.icon }} style={{ width: 30, height: 30 }} />
                    <Text style={{ width: 96, textAlign: 'right', color: lhu.inkSoft, fontWeight: '700' }}>
                      {d.day.mintemp_c}° / {d.day.maxtemp_c}°
                    </Text>
                  </View>
                ))}
              </View>
            </>
          )}
          <TouchableOpacity style={s.refresh} onPress={fetchWeather} activeOpacity={0.85}>
            <Ionicons name="refresh" size={16} color={lhu.gold} />
            <Text style={{ color: '#fff', fontWeight: '800' }}>Refresh</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal visible={keyModal} transparent animationType="fade" onRequestClose={() => setKeyModal(false)}>
        <View style={s.overlay}>
          <View style={s.modalCard}>
            <Text style={s.modalTitle}>Cấu hình WeatherAPI Key</Text>
            <Text style={s.modalSub}>Lấy key miễn phí tại weatherapi.com hoặc dán vào src/lab10/config.js.</Text>
            <TextInput
              style={s.modalInput}
              placeholder="Dán API key..."
              value={draftKey}
              onChangeText={setDraftKey}
              autoCapitalize="none"
            />
            <View style={s.modalBtns}>
              <TouchableOpacity onPress={() => setKeyModal(false)} style={{ padding: 8 }}>
                <Text style={{ color: lhu.muted, fontWeight: '700' }}>Đóng</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={saveKey} style={s.modalSave}>
                <Text style={{ color: '#fff', fontWeight: '800' }}>Lưu Key</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#1b2c48' },
  scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(15,27,61,0.32)' },
  content: { padding: 16, alignItems: 'stretch', paddingBottom: 28 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontSize: 24, fontWeight: '800', color: '#fff' },
  keyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: lhu.ink,
    borderWidth: 1,
    borderColor: lhu.gold,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  keyText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  banner: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  tabs: { flexDirection: 'row', justifyContent: 'center', marginBottom: 12, gap: 10 },
  tab: {
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.88)',
  },
  tabOn: { backgroundColor: lhu.ink, borderWidth: 1, borderColor: lhu.gold },
  card: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: radius.lg,
    padding: 18,
    alignItems: 'stretch',
    overflow: 'hidden',
  },
  city: { fontSize: 20, fontWeight: '800', textAlign: 'center', color: lhu.ink },
  temp: { fontSize: 38, fontWeight: '800', textAlign: 'center', color: lhu.ink, marginTop: 4 },
  line: { fontSize: 16, textAlign: 'center', color: lhu.inkSoft, fontWeight: '700' },
  sub: { fontSize: 13, textAlign: 'center', color: lhu.muted, marginTop: 4 },
  forecastBox: { marginTop: 8, borderTopWidth: 1, borderTopColor: lhu.line, paddingTop: 8 },
  fRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  error: { color: lhu.danger, textAlign: 'center', fontSize: 14, fontWeight: '700', lineHeight: 20 },
  refresh: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: lhu.ink,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: radius.md,
    marginTop: 14,
  },
  overlay: { flex: 1, backgroundColor: 'rgba(15,27,61,0.55)', justifyContent: 'center', padding: 20 },
  modalCard: { backgroundColor: '#fff', borderRadius: radius.lg, padding: 18 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: lhu.ink },
  modalSub: { fontSize: 12.5, color: lhu.muted, marginTop: 4, lineHeight: 18 },
  modalInput: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: lhu.line,
    borderRadius: radius.sm,
    padding: 10,
    backgroundColor: lhu.bg,
  },
  modalBtns: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 14 },
  modalSave: { backgroundColor: lhu.ink, paddingHorizontal: 16, paddingVertical: 8, borderRadius: radius.sm },
});
