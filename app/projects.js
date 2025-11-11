import { ScrollView, View, Text } from 'react-native';
import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import { g, colors } from '../styles';
import { projetos } from '../constants/data';

export default function Projects() {
  return (
    <ScrollView style={g.screen} contentContainerStyle={{ paddingBottom: 32 }}>
      <Section title="Projetos">
        {projetos.map((p, idx) => (
          <ProjectCard key={idx} projeto={p} />
        ))}
        {projetos.length === 0 && (
          <View style={g.card}>
            <Text style={{ color: colors.subtext }}>Sem projetos por enquanto.</Text>
          </View>
        )}
      </Section>
    </ScrollView>
  );
}
