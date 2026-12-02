import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';

import { renderIcon } from './icon';
import { useMorph } from './MorphProvider';
import type { MorphTriggerProps } from './types';

/** Trigger mặc định: `fabIcon` (hoặc dấu "+"), mờ + xoay 45° khi mở. */
export function DefaultTrigger({ progress, colors }: MorphTriggerProps) {
  const { fabIcon } = useMorph();
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.4], [1, 0], Extrapolation.CLAMP),
    transform: [
      { scale: interpolate(progress.value, [0, 0.4], [1, 0.5], Extrapolation.CLAMP) },
      { rotate: `${interpolate(progress.value, [0, 0.4], [0, 45], Extrapolation.CLAMP)}deg` },
    ],
  }));
  return (
    <Animated.View style={[styles.center, style]}>
      {fabIcon != null ? (
        renderIcon(fabIcon, { size: 26, color: colors.fabIcon })
      ) : (
        <Plus color={colors.fabIcon} />
      )}
    </Animated.View>
  );
}

/** Dấu "+" mặc định, vẽ bằng View để không phụ thuộc thư viện icon. */
function Plus({ color }: { color: string }) {
  return (
    <View style={styles.plus}>
      <View style={[styles.plusBar, { backgroundColor: color }]} />
      <View style={[styles.plusBar, styles.plusBarV, { backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  plus: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
  plusBar: { position: 'absolute', width: 20, height: 2.5, borderRadius: 1.25 },
  plusBarV: { transform: [{ rotate: '90deg' }] },
});
