import { View, Text } from 'react-native';
import Section from '../components/Section';
import { g, colors } from '../styles';
import { academic } from '../constants/data';

export default function Academic() {
  return (
    <View style={g.screen}>
      <Section title="Experiência Acadêmica">
        {academic.map((a, idx) => (
          <View key={idx} style={g.card}>
            <Text style={{ color: colors.text, fontWeight: '700' }}>{a.curso}</Text>
            <Text style={{ color: colors.subtext }}>{a.instituicao} • {a.periodo}</Text>
          </View>
        ))}
      </Section>
    </View>
  );
}
