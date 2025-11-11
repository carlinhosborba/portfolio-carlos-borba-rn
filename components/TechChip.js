import { View, Text } from 'react-native';
import { g } from '../styles';

export default function TechChip({ label }) {
  return (
    <View style={g.chip}>
      <Text style={g.chipText}>{label}</Text>
    </View>
  );
}
