import { View, Text, TextInput } from 'react-native';
import Section from '../components/Section';
import { g, colors } from '../styles';
import QRCode from 'react-native-qrcode-svg';
import { useState } from 'react';

export default function Extra() {
  const [value, setValue] = useState('https://expo.dev');

  return (
    <View style={g.screen}>
      <Section title="Funcionalidade Extra" subtitle="Gere QRCodes para qualquer link">
        <View style={g.card}>
          <Text style={{ color: colors.text, marginBottom: 8 }}>Cole/edite um link:</Text>
          <TextInput
            value={value}
            onChangeText={setValue}
            placeholder="https://..."
            placeholderTextColor={colors.subtext}
            style={{ backgroundColor: '#0f172a', color: colors.text, padding: 12, borderRadius: 8 }}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <View style={{ alignItems: 'center', marginTop: 16 }}>
            <QRCode value={value || 'https://expo.dev'} size={180} />
          </View>
          <Text style={{ color: colors.subtext, marginTop: 12 }}>
            Dica: gere o QR do link do seu App publicado no Expo para entregar o trabalho. 😉
          </Text>
        </View>
      </Section>
    </View>
  );
}
