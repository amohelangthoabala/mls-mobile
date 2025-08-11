import { FlatList, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { useProducts } from '@/hooks/useProducts';

export default function HomeScreen() {
  const { data, isLoading, isError } = useProducts();

  // Because API returns { data: [...] }, unwrap it
  const products = data || [];

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ThemedText>Loading data...</ThemedText>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ThemedText>Error loading</ThemedText>
      </SafeAreaView>
    );
  }
  console.log(products);
  return (
    <SafeAreaView style={styles.container}>
      <ParallaxScrollView
        headerBackgroundColor={{ light: '#00B6FF', dark: '#1D3D47' }}
      >
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">Welcome!</ThemedText>
          <HelloWave />
        </ThemedView>

        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={{ gap: 12 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <ThemedText style={styles.icon}>{item.icon}</ThemedText>
              <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
            </TouchableOpacity>
          )}
        />
      </ParallaxScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    paddingHorizontal: 12,
    gap: 12,
    paddingBottom: 16,
  },
  card: {
    flex: 1,
    backgroundColor: '#F2F5F9',
    borderRadius: 12,
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
});