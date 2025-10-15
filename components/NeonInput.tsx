import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps } from 'react-native';
import Colors from '@/constants/colors';

interface NeonInputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export default function NeonInput({ label, error, style, ...props }: NeonInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[
        styles.inputContainer,
        isFocused && styles.inputContainerFocused,
        error && styles.inputContainerError,
      ]}>
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={Colors.cyberpunk.textMuted}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: Colors.cyberpunk.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  inputContainer: {
    backgroundColor: Colors.cyberpunk.glass,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.cyberpunk.glassBorder,
  },
  inputContainerFocused: {
    borderColor: Colors.cyberpunk.neonCyan,
    shadowColor: Colors.cyberpunk.neonCyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 8,
  },
  inputContainerError: {
    borderColor: Colors.cyberpunk.error,
  },
  input: {
    color: Colors.cyberpunk.text,
    fontSize: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  error: {
    color: Colors.cyberpunk.error,
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});
