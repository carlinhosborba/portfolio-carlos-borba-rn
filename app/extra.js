import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Share } from 'react-native';
import Section from '../components/Section';
import { g, colors } from '../styles';
import QRCode from 'react-native-qrcode-svg';
import * as Clipboard from 'expo-clipboard';
import { expoLink } from '../constants/data';

export default function Extra() {
  const [value, setValue] = useState(expoLink); // já começa com o link publicado

  const isValid = /^https?:\/\//i.test(value?.trim() || '');

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync((value || '').trim());
    Alert.alert('Copiado', 'Link copiado para a área de transferência.');
  };

  const shareLink = async () => {
    try {
      await Share.share({
        message: (value || '').trim(),
        url: (value || '').trim(),
        title: 'Meu Portfólio',
      });
    } catch (e) {
      // silencioso
    }
  };

  return (
    <View style={g.screen}>
      <Section title="Funcionalidade Extra" subtitle="Gerar, copiar e compartilhar o link do App">
        <View style={g.card}>
          <Text style={{ color: colors.text, marginBottom: 8 }}>Cole/edite um link:</Text>

          <TextInput
            value={value}
            onChangeText={setValue}
            placeholder="https://expo.dev/..."
            placeholderTextColor={colors.subtext}
            autoCapitalize="none"
            autoCorrect={false}
            style={{
              backgroundColor: '#0f172a',
              color: colors.text,
              padding: 12,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: '#1f2937',
            }}
          />

          <View style={{ alignItems: 'center', marginTop: 16 }}>
            {isValid ? (
              <View
                style={{
                  padding: 16,
                  backgroundColor: '#0b1220',
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: '#1f2937',
                }}
              >
                <QRCode value={(value || '').trim()} size={200} />
              </View>
            ) : (
              <Text style={{ color: '#fca5a5' }}>Informe um link válido (http/https)</Text>
            )}
          </View>

          <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
            <TouchableOpacity
              onPress={copyToClipboard}
              style={{
                flex: 1,
                backgroundColor: '#111827',
                padding: 12,
                borderRadius: 10,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#1f2937',
              }}
            >
              <Text style={{ color: colors.text, fontWeight: '600' }}>Copiar Link</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={shareLink}
              style={{
                flex: 1,
                backgroundColor: '#06b6d4',
                padding: 12,
                borderRadius: 10,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#031b22', fontWeight: '800' }}>Compartilhar</Text>
            </TouchableOpacity>
          </View>

          <Text style={{ color: colors.subtext, marginTop: 12 }}>
            @carlinhosborba 
          </Text>
        </View>
      </Section>
    </View>
  );
}
