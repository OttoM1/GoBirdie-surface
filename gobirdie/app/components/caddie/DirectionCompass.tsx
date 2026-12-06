import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  Line,
  LinearGradient as SvgLinearGradient,
  Polygon,
  RadialGradient,
  Stop,
} from 'react-native-svg';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { BORDER_RADIUS, C, SPACING, f } from '@/app/constants/theme';

const NEON = '#12F3A0';

const COMPASS_BASE = 152;
export const COMPASS_SIZE = Math.round(COMPASS_BASE * 0.7);
const COMPASS_K = COMPASS_SIZE / COMPASS_BASE;
const COMPASS_GLOW_LG = Math.round(188 * COMPASS_K);
const COMPASS_GLOW_SM = Math.round(140 * COMPASS_K);
const COMPASS_CORE_OUTER = Math.round(22 * COMPASS_K);
const COMPASS_CORE_INNER = Math.round(9 * COMPASS_K);
const COMPASS_FACE_INNER = 'rgb(3, 52, 47)';
const COMPASS_FACE_OUTER = 'rgba(0, 8, 4, 0.05)';

const CENTER = COMPASS_SIZE / 2;
const RADIUS = COMPASS_SIZE / 2 - Math.round(12 * COMPASS_K);

const TICKS = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * 5 * Math.PI) / 180;
  const major = i % 9 === 0;
  const inner = RADIUS - (major ? Math.round(13 * COMPASS_K) : Math.round(10 * COMPASS_K));
  const outer = RADIUS - 1;
  return {
    x1: CENTER + inner * Math.sin(angle),
    y1: CENTER - inner * Math.cos(angle),
    x2: CENTER + outer * Math.sin(angle),
    y2: CENTER - outer * Math.cos(angle),
    major,
  };
});

const LABEL_ANGLES = [0, 90, 180, 270];

/** Live heading compass: the needle springs to `bearing` (degrees from north). */
export function DirectionCompass({ bearing = null }: { bearing?: number | null }) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (bearing === null) return;
    rotation.value = withSpring(bearing, {
      damping: 14,
      stiffness: 90,
    });
  }, [bearing, rotation]);

  const needleStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={styles.compassWrapper}>
      <View style={styles.compassGlowLarge} />
      <View style={styles.compassGlowSmall} />

      <View style={styles.sweepRing} />

      <Svg width={COMPASS_SIZE} height={COMPASS_SIZE}>
        <Defs>
          <RadialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={COMPASS_FACE_INNER} />
            <Stop offset="100%" stopColor={COMPASS_FACE_OUTER} />
          </RadialGradient>
        </Defs>

        <Circle cx={CENTER} cy={CENTER} r={RADIUS} fill="url(#bgGlow)" />

        <Circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          stroke="rgba(250, 246, 246, 0.08)"
          strokeWidth={Math.max(1, 2 * COMPASS_K)}
          fill={COMPASS_FACE_OUTER}
        />

        <Circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS - Math.round(10 * COMPASS_K)}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={Math.max(1, COMPASS_K)}
          fill="transparent"
        />

        {TICKS.map((tick, index) => (
          <Line
            key={index}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.major ? C.h.mint : 'rgba(255,255,255,0.18)'}
            strokeWidth={tick.major ? Math.max(1, 2.2 * COMPASS_K) : Math.max(1, COMPASS_K)}
          />
        ))}

        {LABEL_ANGLES.map((deg) => {
          const angle = (deg * Math.PI) / 180;
          const distance = RADIUS - Math.round(34 * COMPASS_K);
          return (
            <G
              key={deg}
              x={CENTER + distance * Math.sin(angle)}
              y={CENTER - distance * Math.cos(angle)}
            >
              <Circle r={Math.round(13 * COMPASS_K)} fill="rgba(255,255,255,0.03)" />
            </G>
          );
        })}
      </Svg>

      <View style={styles.compassLabelsOverlay}>
        <Text style={[styles.cardinal, styles.north]}>N</Text>
        <Text style={[styles.cardinal, styles.east]}>E</Text>
        <Text style={[styles.cardinal, styles.south]}>S</Text>
        <Text style={[styles.cardinal, styles.west]}>W</Text>
      </View>

      <Animated.View style={[styles.needleContainer, needleStyle]}>
        <Svg width={COMPASS_SIZE * 0.58} height={COMPASS_SIZE * 0.58} viewBox="0 0 180 180">
          <Defs>
            <SvgLinearGradient id="needleFill" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#DFFFF5" />
              <Stop offset="100%" stopColor={NEON} />
            </SvgLinearGradient>
          </Defs>
          <Polygon points="90,14 108,104 90,90 72,104" fill="url(#needleFill)" />
          <Polygon points="90,166 100,104 90,116 80,104" fill="rgba(255,255,255,0.28)" />
        </Svg>
      </Animated.View>

      <View style={styles.compassCoreOuter}>
        <View style={styles.compassCoreInner} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  compassWrapper: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
    width: COMPASS_SIZE - 16,
    height: COMPASS_SIZE - 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compassGlowLarge: {
    boxShadow: ' 0 0 8px rgba(9, 220, 149, 0.43))',
    position: 'absolute',
    width: COMPASS_GLOW_LG - 20,
    height: COMPASS_GLOW_LG - 20,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(6, 141, 101, 0.19)',
  },
  compassGlowSmall: {
    position: 'absolute',
    width: COMPASS_GLOW_SM - 16,
    height: COMPASS_GLOW_SM - 16,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(12, 12, 12, 0.55)',
  },
  sweepRing: {
    position: 'absolute',
    width: COMPASS_SIZE - 12,
    height: COMPASS_SIZE - 12,
    borderRadius: BORDER_RADIUS.full,
    borderTopWidth: StyleSheet.hairlineWidth * 2,
    borderTopColor: 'rgb(133, 137, 136)',
    boxShadow: '0 0 5px rgba(18, 243, 228, 0.55)',
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
  },
  compassLabelsOverlay: {
    position: 'absolute',
    width: COMPASS_SIZE - 16,
    height: COMPASS_SIZE - 16,
  },
  cardinal: {
    position: 'absolute',
    color: '#FFFFFF',
    fontSize: Math.round(12 * COMPASS_K),
    fontFamily: f.l,
    textShadowColor: 'rgba(18,243,160,0.5)',
    textShadowRadius: Math.round(10 * COMPASS_K),
  },
  north: {
    top: Math.round(16 * COMPASS_K),
    alignSelf: 'center',
    color: C.h.error,
  },
  east: {
    right: Math.round(18 * COMPASS_K),
    top: '47%',
    fontFamily: f.l,
  },
  south: {
    bottom: Math.round(14 * COMPASS_K),
    alignSelf: 'center',
    fontFamily: f.l,
  },
  west: {
    left: Math.round(16 * COMPASS_K),
    top: '47%',
    fontFamily: f.l,
  },
  needleContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  compassCoreOuter: {
    position: 'absolute',
    width: COMPASS_CORE_OUTER,
    height: COMPASS_CORE_OUTER,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    boxShadow: '0 0 12px rgba(18, 243, 160, 0.55)',
    alignItems: 'center',
  },
  compassCoreInner: {
    width: COMPASS_CORE_INNER - 14,
    height: COMPASS_CORE_INNER - 14,
    borderRadius: BORDER_RADIUS.full,
  },
});
