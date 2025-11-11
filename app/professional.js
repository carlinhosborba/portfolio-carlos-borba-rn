import { View, Text } from 'react-native';
import Section from '../components/Section';
import { g, colors } from '../styles';
import { experiencia } from '../constants/data';

export default function Professional() {
  return (
    <View style={g.screen}>
      <Section title="Experiência Profissional">
        {experiencia.map((e, idx) => (
          <View key={idx} style={g.card}>
            <Text style={{ color: colors.text, fontWeight: '700' }}>{e.cargo}</Text>
            <Text style={{ color: colors.subtext }}>{e.org} • {e.periodo}</Text>
          </View>
        ))}
      </Section>
    </View>
  );
}
