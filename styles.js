import { StyleSheet } from 'react-native';

export const colors = {
  bg: '#0b1220',
  card: '#111827',
  text: '#e5e7eb',
  subtext: '#9ca3af',
  primary: '#22d3ee',
  chip: '#1f2937',
  success: '#10b981',
  danger: '#ef4444'
};

export const g = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24
  },
  title: { fontSize: 28, color: colors.text, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 14, color: colors.subtext, marginBottom: 16 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  chip: {
    backgroundColor: colors.chip,
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: 999, marginRight: 8, marginBottom: 8
  },
  chipText: { color: colors.text, fontSize: 12 },
  btn: {
    backgroundColor: colors.primary, padding: 12,
    borderRadius: 10, alignItems: 'center', justifyContent: 'center'
  },
  btnText: { color: '#0b1220', fontWeight: '700' },
  link: { color: colors.primary, fontWeight: '600' }
});
