import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Stack } from 'expo-router';
import { Search, Star, Globe } from 'lucide-react-native';
import CyberpunkBackground from '@/components/CyberpunkBackground';
import GlassCard from '@/components/GlassCard';
import NeonButton from '@/components/NeonButton';
import { useTelescope } from '@/contexts/TelescopeContext';
import Colors from '@/constants/colors';

const POPULAR_OBJECTS = [
  { name: 'Marte', type: 'planet', ra: 0, dec: 0 },
  { name: 'Júpiter', type: 'planet', ra: 0, dec: 0 },
  { name: 'Saturno', type: 'planet', ra: 0, dec: 0 },
  { name: 'Vênus', type: 'planet', ra: 0, dec: 0 },
  { name: 'Sirius', type: 'star', ra: 101.287, dec: -16.716 },
  { name: 'Betelgeuse', type: 'star', ra: 88.793, dec: 7.407 },
  { name: 'M31 (Andrômeda)', type: 'messier', ra: 10.685, dec: 41.269 },
  { name: 'M42 (Órion)', type: 'messier', ra: 83.822, dec: -5.391 },
];

export default function ExploreScreen() {
  const { goToEquatorial, startTracking } = useTelescope();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedObject, setSelectedObject] = useState<typeof POPULAR_OBJECTS[0] | null>(null);

  const filteredObjects = POPULAR_OBJECTS.filter(obj =>
    obj.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleGoTo = (obj: typeof POPULAR_OBJECTS[0]) => {
    goToEquatorial(obj.ra, obj.dec);
    startTracking(obj.name);
    setSelectedObject(obj);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Explorar o Céu' }} />
      <CyberpunkBackground />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <GlassCard neonBorder style={styles.card}>
          <Text style={styles.cardTitle}>BUSCAR OBJETO</Text>
          
          <View style={styles.searchContainer}>
            <Search size={20} color={Colors.cyberpunk.neonCyan} />
            <TextInput
              style={styles.searchInput}
              placeholder="Digite o nome do objeto..."
              placeholderTextColor={Colors.cyberpunk.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </GlassCard>

        <GlassCard style={styles.card}>
          <Text style={styles.cardTitle}>OBJETOS POPULARES</Text>
          
          {filteredObjects.map((obj, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.objectItem,
                selectedObject?.name === obj.name && styles.objectItemSelected,
              ]}
              onPress={() => handleGoTo(obj)}
            >
              <View style={styles.objectIcon}>
                {obj.type === 'planet' ? (
                  <Globe size={24} color={Colors.cyberpunk.neonPurple} />
                ) : (
                  <Star size={24} color={Colors.cyberpunk.neonCyan} />
                )}
              </View>
              <View style={styles.objectInfo}>
                <Text style={styles.objectName}>{obj.name}</Text>
                <Text style={styles.objectType}>{getTypeLabel(obj.type)}</Text>
              </View>
              <View style={styles.objectCoords}>
                <Text style={styles.coordText}>RA: {obj.ra.toFixed(2)}°</Text>
                <Text style={styles.coordText}>Dec: {obj.dec.toFixed(2)}°</Text>
              </View>
            </TouchableOpacity>
          ))}
        </GlassCard>

        {selectedObject && (
          <GlassCard neonBorder style={styles.card}>
            <Text style={styles.cardTitle}>OBJETO SELECIONADO</Text>
            <Text style={styles.selectedName}>{selectedObject.name}</Text>
            <Text style={styles.selectedType}>{getTypeLabel(selectedObject.type)}</Text>
            <NeonButton
              title="Ir para Objeto (GoTo)"
              onPress={() => handleGoTo(selectedObject)}
              style={styles.gotoButton}
            />
          </GlassCard>
        )}
      </ScrollView>
    </View>
  );
}

function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    planet: 'Planeta',
    star: 'Estrela',
    messier: 'Objeto Messier',
  };
  return labels[type] || type;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cyberpunk.darkBg,
  },
  scrollContent: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.cyberpunk.neonCyan,
    marginBottom: 16,
    letterSpacing: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cyberpunk.glass,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.cyberpunk.glassBorder,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    color: Colors.cyberpunk.text,
    fontSize: 16,
  },
  objectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cyberpunk.glass,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.cyberpunk.glassBorder,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  objectItemSelected: {
    borderColor: Colors.cyberpunk.neonCyan,
    borderWidth: 2,
  },
  objectIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  objectInfo: {
    flex: 1,
  },
  objectName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.cyberpunk.text,
    marginBottom: 4,
  },
  objectType: {
    fontSize: 12,
    color: Colors.cyberpunk.textSecondary,
  },
  objectCoords: {
    alignItems: 'flex-end',
  },
  coordText: {
    fontSize: 11,
    color: Colors.cyberpunk.textMuted,
  },
  selectedName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.cyberpunk.neonPurple,
    textAlign: 'center',
    marginBottom: 8,
  },
  selectedType: {
    fontSize: 14,
    color: Colors.cyberpunk.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  gotoButton: {
    marginTop: 8,
  },
});
