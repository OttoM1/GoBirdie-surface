export const conditions = [
  {
    label: 'Calm morning',
    hint: 'Light breeze and mild temperatures',
    temperature: '17 °C',
    wind: '4 km/h',
    humidity: '58%',
    summary: 'Light wind',
    note: 'Example of a compact conditions card with short values.',
  },
  {
    label: 'Blustery afternoon',
    hint: 'Stronger wind and cooler air',
    temperature: '12 °C',
    wind: '28 km/h',
    humidity: '72%',
    summary: 'Gusty wind',
    note: 'Example of the same layout with longer display values.',
  },
] as const;
