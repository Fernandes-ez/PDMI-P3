import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../styles/globalStyles';
import { WeeklyProgress } from '../types';

interface TimelineProgressProps {
  weeklyData: WeeklyProgress[];
}

export default function TimelineProgress({ weeklyData }: TimelineProgressProps): JSX.Element {
  const maxHours = Math.max(...weeklyData.map((d) => d.hours), 1);

  return (
    <View style={{ marginTop: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', height: 120 }}>
        {weeklyData.map((day, index) => {
          const heightPercent = (day.hours / maxHours) * 100;
          return (
            <View
              key={index}
              style={{
                flex: 1,
                alignItems: 'center',
                marginHorizontal: 4,
              }}
            >
              <View
                style={{
                  width: '100%',
                  height: 100,
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                }}
              >
                <View
                  style={{
                    width: '80%',
                    height: `${heightPercent}%`,
                    backgroundColor: colors.primary,
                    borderRadius: 4,
                    minHeight: day.hours > 0 ? 8 : 0,
                  }}
                />
              </View>
              <Text
                style={{
                  color: colors.textSecondary,
                  fontSize: 10,
                  marginTop: 8,
                  textAlign: 'center',
                }}
              >
                {day.date}
              </Text>
              <Text
                style={{
                  color: colors.text,
                  fontSize: 12,
                  marginTop: 4,
                  fontWeight: '600',
                }}
              >
                {day.hours}h
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

