import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import ChoiceCard from './components/ChoiceCard';
import InsightRow from './components/InsightRow';
import WeatherDatum from './components/WeatherDatum';
import { conditions } from './fixtures/conditions';
import { colors, radius, spacing } from './theme';

export default function App() {
  const [selected, setSelected] = useState(0);
  const example = conditions[selected];

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <View style={styles.heading}>
          <Text style={styles.title} accessibilityRole="header">GoBirdie UI Surface</Text>
          <Text style={styles.body}>Preview the playing conditions components with synthetic weather.</Text>
        </View>

        <View style={styles.group} accessibilityRole="radiogroup" accessibilityLabel="Weather examples">
          {conditions.map(({ label, hint }, index) => (
            <ChoiceCard
              key={label}
              label={label}
              hint={hint}
              selected={index === selected}
              onPress={() => setSelected(index)}
            />
          ))}
        </View>

        <View style={styles.panel} accessibilityLiveRegion="polite">
          <Text style={styles.panelTitle} accessibilityRole="header">Playing conditions</Text>
          <View style={styles.metrics}>
            <WeatherDatum label="Temperature" value={example.temperature} />
            <WeatherDatum label="Wind" value={example.wind} />
            <WeatherDatum label="Humidity" value={example.humidity} />
          </View>
          <InsightRow detail={example.summary} note={example.note} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  container: { alignItems: 'center', paddingHorizontal: spacing.md, paddingVertical: spacing.xxl },
  content: { width: '100%', maxWidth: 560, gap: spacing.xl },
  heading: { gap: spacing.sm },
  title: { color: colors.text, fontSize: 36, fontWeight: '600', letterSpacing: -1.2 },
  body: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  group: { gap: spacing.sm },
  panel: {
    gap: spacing.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  panelTitle: { color: colors.text, fontSize: 20, fontWeight: '600' },
  metrics: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: spacing.md },
});
