import { View, Text, Pressable, Linking, Image } from 'react-native';
import Section from '../components/Section';
import { g, colors } from '../styles';
import { profile } from '../constants/data';
import * as Clipboard from 'expo-clipboard';

export default function Home() {
  const openWhats = () =>
    Linking.openURL(
      `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
        'Olá, Carlos! Vim pelo seu app de portfólio. 🙂'
      )}`
    );

  const copyEmail = async () => {
    await Clipboard.setStringAsync(profile.email);
    alert('Email copiado!');
  };

  return (
    <View style={g.screen}>

      {/* FOTO ACIMA DO TÍTULO */}
      <View style={{ alignItems: 'center', marginTop: 8, marginBottom: 8 }}>
        <Image
          source={require('../assets/images/perfil.jpg')}
          style={{
            width: 130,
            height: 130,
            borderRadius: 65,
            borderWidth: 2,
            borderColor: colors.accent || '#00BFFF',
          }}
        />
      </View>

      {/* TÍTULO + CONTEÚDO */}
      <Section title="Carlos Borba" subtitle={profile.role}>
        <View style={g.card}>
          <Text style={{ color: colors.text }}>{profile.bio}</Text>
        </View>

        <View style={[g.row, { gap: 10 }]}>
          <Pressable style={g.btn} onPress={openWhats}>
            <Text style={g.btnText}>Chamar no WhatsApp</Text>
          </Pressable>
          <Pressable
            style={[g.btn, { backgroundColor: colors.chip }]}
            onPress={copyEmail}
          >
            <Text style={{ color: colors.text, fontWeight: '700' }}>
              Copiar Email
            </Text>
          </Pressable>
        </View>
      </Section>

      <Section title="Links">
        <View style={g.card}>
          <Text style={{ color: colors.text }}>GitHub</Text>
          <Pressable onPress={() => Linking.openURL(profile.github)}>
            <Text style={g.link}>{profile.github}</Text>
          </Pressable>

          <Text style={{ color: colors.text, marginTop: 8 }}>LinkedIn</Text>
          <Pressable onPress={() => Linking.openURL(profile.linkedin)}>
            <Text style={g.link}>{profile.linkedin}</Text>
          </Pressable>
        </View>
      </Section>
    </View>
  );
}
