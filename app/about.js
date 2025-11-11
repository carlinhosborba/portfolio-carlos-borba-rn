import { View, Text } from 'react-native';
import Section from '../components/Section';
import TechChip from '../components/TechChip';
import { g, colors } from '../styles';
import { tecnologias } from '../constants/data';

export default function About() {
  return (
    <View style={g.screen}>
      <Section title="Sobre o App" subtitle="Tecnologias, módulos e funcionalidade extra">
        <View style={g.card}>
          <Text style={{ color: colors.text, marginBottom: 8 }}>
            Este App foi feito com <Text style={{ fontWeight: '700' }}>React Native + Expo</Text> e usa <Text style={{ fontWeight: '700' }}>Expo Router</Text> para navegação por abas.
          </Text>
          <Text style={{ color: colors.text }}>
            Funcionalidades extras: favoritos com armazenamento local (AsyncStorage), contato rápido via WhatsApp, copiar email para a área de transferência e geração de QR Codes para links (tela "Extra").
          </Text>
        </View>
      </Section>

      <Section title="Tecnologias e Módulos">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {tecnologias.map(t => <TechChip key={t} label={t} />)}
        </View>
      </Section>
    </View>
  );
}
