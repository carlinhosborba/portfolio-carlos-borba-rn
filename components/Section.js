import { View, Text } from 'react-native';
import { g } from '../styles';

export default function Section({ title, subtitle, children }) {
  return (
    <View style={{ marginBottom: 16 }}>
      {title ? <Text style={g.title}>{title}</Text> : null}
      {subtitle ? <Text style={g.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );
}
