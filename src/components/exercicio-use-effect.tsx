import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Post {
  id: number;
  title: string;
  body: string;
}

const POSTS_API_URL = 'https://jsonplaceholder.typicode.com/posts';
const DEBOUNCE_DELAY_MS = 500;
const CONNECTIVITY_INTERVAL_MS = 4000;

export default function ExercicioUseEffect() {
  // ----- Cenário 1: busca de posts ao montar -----
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ----- Cenário 2: cronômetro -----
  const [seconds, setSeconds] = useState(0);

  // ----- Cenário 3: busca com debounce -----
  const [searchText, setSearchText] = useState('');
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);

  // ----- Cenário 4: conectividade simulada -----
  const [isOnline, setIsOnline] = useState(true);

  // useEffect 1 — busca os posts uma única vez, quando o componente monta (deps [])
  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();
    const { signal } = controller;

    async function loadPosts() {
      try {
        const response = await fetch(POSTS_API_URL, { signal });

        // fetch NÃO lança exceção em erros HTTP 4xx/5xx — verificar explicitamente
        if (!response.ok) {
          throw new Error(
            `Erro HTTP ${response.status}: não foi possível carregar os posts.`
          );
        }

        const data: Post[] = await response.json();

        if (isActive) {
          setPosts(data);
        }
      } catch (err) {
        // Ignora AbortError: o cancelamento no unmount não é um erro real
        if (isActive && !(err instanceof Error && err.name === 'AbortError')) {
          setError(
            err instanceof Error
              ? err.message
              : 'Erro inesperado ao buscar os posts.'
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    loadPosts();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, []);

  // useEffect 2 — cronômetro: incrementa a cada 1s, com cleanup (deps [])
  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  // useEffect 3 — debounce de ~500ms: só aplica o filtro após a pausa na digitação
  // Se o campo está vazio, aplica o filtro diretamente (todos os posts), sem esperar
  useEffect(() => {
    const query = searchText.trim().toLowerCase();

    if (query === '') {
      setFilteredPosts(posts);
      return;
    }

    const timerId = setTimeout(() => {
      setFilteredPosts(
        posts.filter((post) => post.title.toLowerCase().includes(query))
      );
    }, DEBOUNCE_DELAY_MS);

    return () => clearTimeout(timerId);
  }, [searchText, posts]);

  // useEffect 4 — simula online/offline alternando o estado a cada poucos segundos
  useEffect(() => {
    const intervalId = setInterval(() => {
      setIsOnline((prev) => !prev);
    }, CONNECTIVITY_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, []);

  const renderPost = useCallback(({ item }: { item: Post }) => {
    return (
      <View style={styles.postCard}>
        <View style={styles.postCardHeader}>
          <Text style={styles.postId}>#{item.id}</Text>
        </View>
        <Text style={styles.postTitle}>{item.title}</Text>
        <Text style={styles.postBody} numberOfLines={2}>
          {item.body}
        </Text>
      </View>
    );
  }, []);

  const keyExtractor = useCallback((item: Post) => String(item.id), []);

  const header = (
    <View>
      <Text style={styles.title}>Exercício useEffect</Text>
      <Text style={styles.subtitle}>
        Quatro cenários de useEffect em um único componente
      </Text>

      {/* Cenário 4 — status de conectividade */}
      <View
        style={[styles.statusRow, !isOnline && styles.statusRowOffline]}
        accessible={true}
        accessibilityRole="text"
        accessibilityLabel={`Status da conexão: ${isOnline ? 'online' : 'offline'}`}
      >
        <View
          style={[styles.statusDot, { backgroundColor: isOnline ? '#2e7d32' : '#c62828' }]}
        />
        <Text style={[styles.statusText, !isOnline && styles.statusTextOffline]}>
          {isOnline ? 'Online' : 'Offline'}
        </Text>
        <Text style={styles.statusHint}>4. Conectividade simulada</Text>
      </View>

      {/* Cenário 2 — cronômetro */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          2. Cronômetro (setInterval + cleanup)
        </Text>
        <Text style={styles.timerText}>{seconds}s</Text>
      </View>

      {/* Cenário 3 — busca com debounce */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          3. Busca por título (debounce de 500ms)
        </Text>
        <TextInput
          style={styles.input}
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Filtrar posts pelo título..."
          placeholderTextColor="#8a94a6"
          autoCorrect={false}
          autoCapitalize="none"
          accessibilityLabel="Filtrar posts pelo título"
        />
      </View>

      {/* Cenário 1 — loading / erro / estado vazio */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Posts da API (fetch no mount)</Text>

        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#1976d2" />
            <Text style={styles.loadingText}>Carregando posts...</Text>
          </View>
        )}

        {!loading && error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>Falha ao carregar</Text>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!loading && !error && posts.length === 0 && (
          <Text style={styles.emptyText}>Nenhum post carregado.</Text>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {!isOnline && (
        <View
          style={styles.offlineBanner}
          accessible={true}
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          <Text style={styles.offlineBannerText}>Você está offline</Text>
        </View>
      )}

      <FlatList
        data={filteredPosts}
        renderItem={renderPost}
        keyExtractor={keyExtractor}
        ListHeaderComponent={header}
        ListEmptyComponent={
          !loading && !error && searchText.trim() !== '' ? (
            <Text style={styles.emptyText}>
              Nenhum post encontrado para "{searchText.trim()}".
            </Text>
          ) : null
        }
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f2f4f8',
  },
  offlineBanner: {
    backgroundColor: '#c62828',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  offlineBannerText: {
    color: '#ffffff',
    fontWeight: '700',
    textAlign: 'center',
    fontSize: 15,
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#5c6b73',
    marginBottom: 16,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e8f5e9',
    borderColor: '#a5d6a7',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    gap: 8,
  },
  statusRowOffline: {
    backgroundColor: '#ffebee',
    borderColor: '#ef9a9a',
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2e7d32',
  },
  statusTextOffline: {
    color: '#c62828',
  },
  statusHint: {
    fontSize: 12,
    color: '#5c6b73',
    marginLeft: 'auto',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e3e8ee',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#37474f',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  timerText: {
    fontSize: 42,
    fontWeight: '700',
    color: '#1976d2',
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  input: {
    borderWidth: 1,
    borderColor: '#cfd8dc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1a1a2e',
    backgroundColor: '#fafbfc',
  },
  center: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#5c6b73',
  },
  errorBox: {
    backgroundColor: '#ffebee',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ef9a9a',
  },
  errorTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#c62828',
    marginBottom: 4,
  },
  errorText: {
    fontSize: 14,
    color: '#b71c1c',
  },
  emptyText: {
    fontSize: 14,
    color: '#5c6b73',
    textAlign: 'center',
    paddingVertical: 16,
  },
  postCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e3e8ee',
  },
  postCardHeader: {
    marginBottom: 6,
  },
  postId: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1976d2',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 6,
  },
  postBody: {
    fontSize: 14,
    color: '#5c6b73',
    lineHeight: 20,
  },
});
