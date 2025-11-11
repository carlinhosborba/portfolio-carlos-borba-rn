import { View, Text, Pressable, Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { g, colors } from '../styles';

export default function ProjectCard({ projeto }) {
  const key = `fav:${projeto.link}`;
  const [fav, setFav] = useState(false);

  useEffect(() => { (async () => {
    const v = await AsyncStorage.getItem(key);
    setFav(v === '1');
  })(); }, []);

  const toggleFav = async () => {
    const next = !fav;
    setFav(next);
    await AsyncStorage.setItem(key, next ? '1' : '0');
  };

  return (
    <View style={g.card}>
      <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>{projeto.titulo}</Text>
      <Text style={{ color: colors.subtext, marginTop: 4 }}>{projeto.descricao}</Text>
      <View style={[g.row, { flexWrap: 'wrap', marginTop: 8 }]}>
        {projeto.tags?.map((t) => (
          <View key={t} style={g.chip}><Text style={g.chipText}>{t}</Text></View>
        ))}
      </View>
      <View style={[g.row, { gap: 10, marginTop: 12 }]}>
        <Pressable style={g.btn} onPress={() => Linking.openURL(projeto.link)}>
          <Text style={g.btnText}>Abrir</Text>
        </Pressable>
        <Pressable onPress={toggleFav} style={[g.btn, { backgroundColor: fav ? colors.success : colors.chip }]}>
          <Text style={{ color: fav ? '#0b1220' : colors.text, fontWeight: '700' }}>{fav ? 'Favoritado' : 'Favoritar'}</Text>
        </Pressable>
      </View>
    </View>
  );
}
