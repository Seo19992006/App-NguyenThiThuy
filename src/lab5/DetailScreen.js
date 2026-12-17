import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DecorCard, Rings, Stripes, Diamonds } from '../components/Pattern';
import { colors, radius } from '../theme';

const DetailScreen = ({ route, navigation }) => {
  const { message, product } = route.params;
  return (
    <View style={styles.container}>
      <DecorCard style={styles.card}>
        <Rings color="rgba(224,165,38,0.3)" count={3} step={32} style={{ top: 16, right: 20 }} />
        <Stripes style={{ right: 16, top: 10 }} height={64} />
        <Diamonds style={{ left: 20, top: 16 }} count={4} />
        <Text style={styles.title}>Màn hình Chi tiết</Text>
        <Text style={styles.message}>{message}</Text>
        {product && (
          <>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>{product.price}</Text>
            <Text style={styles.desc}>{product.desc}</Text>
          </>
        )}
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Quay lại</Text>
        </TouchableOpacity>
      </DecorCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center', backgroundColor: 'transparent' },
  card: { marginHorizontal: 0, paddingVertical: 22, paddingRight: 16, alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.ink, marginTop: 12 },
  message: { color: colors.muted, marginTop: 6, marginBottom: 16 },
  name: { fontSize: 20, fontWeight: '800', color: colors.ink },
  price: { fontSize: 18, fontWeight: '700', color: colors.gold, marginVertical: 6 },
  desc: { textAlign: 'center', color: colors.muted, marginBottom: 20, paddingHorizontal: 8 },
  button: { backgroundColor: colors.ink, paddingVertical: 12, paddingHorizontal: 28, borderRadius: radius.md },
  buttonText: { color: '#fff', fontWeight: '800' },
});

export default DetailScreen;
