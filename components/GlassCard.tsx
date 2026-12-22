import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Colors from '@/constants/colors';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  neonBorder?: boolean;
}

export default function GlassCard({ children, style, neonBorder = false }: GlassCardProps) {
  return (
    <View style={[styles.container, neonBorder && styles.neonBorder, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.cyberpunk.glass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.cyberpunk.glassBorder,
    padding: 20,
  },
  neonBorder: {
    borderColor: Colors.cyberpunk.neonPurple,
    borderWidth: 2,
    shadowColor: Colors.cyberpunk.neonPurple,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
});
