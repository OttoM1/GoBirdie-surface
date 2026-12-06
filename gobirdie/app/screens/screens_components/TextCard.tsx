import React from 'react';
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
  StyleProp, ViewStyle,
  Pressable,
} from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { SafeBlurFill } from '@/components/SafeBlur';
import { BORDER_RADIUS, C, SPACING, f } from '../../constants/theme';
import { router, useNavigationContainerRef, type Href } from 'expo-router';
import { openFromRoot } from '@/app/lib/openMenuDestination';

const DEFAULT_IMAGE = require('@/app/ui_assets/Auth2.png');

export type TextCardProps = {
  title: string;
  body: string;
  eyebrow?: string;
 // icon?: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  image?: ImageSourcePropType;
  style?: StyleProp<ViewStyle>;
  link?: Href;
  linkText?: string;

};

export default function TextCard({
  title,
  body,
  eyebrow,
  //icon = 'golf',
  image,
  link,
  linkText,
  style,
}: TextCardProps) {
  const navigationRef = useNavigationContainerRef();
  const heroSource = image ?? DEFAULT_IMAGE;
  const hasHero = image != null;

  return (
    <View style={[styles.card, !hasHero && styles.cardCompact]}>
      {eyebrow ? <Text style={styles.cardEyebrow}>{eyebrow}</Text> : null}

      {hasHero ? (
        <Image source={heroSource} style={styles.cardImageTop}  />
      ) : null}
      <View style={[styles.cardHeader, !hasHero && styles.cardHeaderCompact]}>
      
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <Text style={styles.cardBody}>{body}</Text>
      {link && linkText ? (
        <Pressable

          onPress={() => openFromRoot(navigationRef.getRootState(), link, router)}
          accessibilityRole="button"
          accessibilityLabel={linkText}
        >
          <Text style={styles.link}>{linkText}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    minHeight: 320,
    borderRadius: 0,
    borderBottomWidth: StyleSheet.hairlineWidth * 2,
    borderBottomColor: 'rgba(164, 168, 167, 0.4)',
    paddingBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
    display: 'flex',
    flexDirection: 'column',
  },
  cardCompact: {
    minHeight: undefined,
    paddingTop: SPACING.md,
  },
  cardImageTop: {
//    ...StyleSheet.absoluteFill,
    width: 185,
    height: 380,
    alignSelf: 'center',

    position: 'relative',
    boxShadow: 'inset 0 0 18px rgba(0, 0, 0, 0.7)',
    right: 0,
    resizeMode: 'cover',
    opacity: 0.92,
  },
  cardEyebrow: {
    marginVertical: SPACING.lg,
    fontSize: 16,
    fontFamily: f.l,
    fontWeight: '300',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: 'rgb(129, 129, 129)',
  },
  cardHeader: {
    marginTop: SPACING.lg,
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sd,
    marginBottom: SPACING.sm,
  },
  cardHeaderCompact: {
    marginTop: 0,
  },
  cardIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    flex: 1,
    fontSize: 21,
    textTransform: 'uppercase',
    fontWeight: '300',
    lineHeight: 35,
    fontFamily: f.x,
    color: C.h.titleWhite,
  },
  cardBody: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: f.l,
    fontWeight: '200',
    color: 'rgb(209, 213, 214)',
  },
  link: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: f.l,
    fontWeight: '200',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
    textAlign: 'right',
    color: 'rgb(148, 255, 216)',
  }
});
