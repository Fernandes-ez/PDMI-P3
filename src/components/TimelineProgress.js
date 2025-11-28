import React from 'react';
import { View, Text } from 'react-native';
import { styles, colors } from '../styles/globalStyles';

export default function ProgressBar({ progress, height = 8, showLabel = false }) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <View>
      {showLabel && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>Progresso</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
            {clampedProgress.toFixed(0)}%
          </Text>
        </View>
      )}
      <View style={[styles.progressBar, { height }]}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${clampedProgress}%`,
              backgroundColor: colors.primary,
            },
          ]}
        />
      </View>
    </View>
  );
}

