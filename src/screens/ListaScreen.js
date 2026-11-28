import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { listarProdutos } from '../api';
import { useFavoritos } from '../context/FavoritosContext';

export default function ListaScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const { favoritos, alternarFavorito } = useFavoritos();

  useEffect(() => {
    async function carregarProdutos() {
      try {
        setProdutos(await listarProdutos());
      } catch {
        setErro(true);
      } finally {
        setCarregando(false);
      }
    }

    carregarProdutos();
  }, []);

  return (
    <FlatList
      data={produtos}
      keyExtractor={(item) => String(item.id)}
      ListEmptyComponent={
        <Text style={styles.mensagem}>
          {carregando
            ? 'Carregando...'
            : erro
              ? 'Erro ao carregar produtos. Verifique sua conexão com a internet.'
              : null}
        </Text>
      }
      renderItem={({ item }) => (
        <Pressable style={styles.item} onPress={() => navigation.navigate('Detalhe', { id: item.id })}>
          <Text style={styles.titulo}>{item.title}</Text>
          <Text>R$ {item.price}</Text>
          <Pressable onPress={() => alternarFavorito(item.id)}>
            <Text>{favoritos.includes(item.id) ? '★ Favorito' : '☆ Favoritar'}</Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  titulo: { fontSize: 16, fontWeight: 'bold' },
  mensagem: { padding: 16, textAlign: 'center' },
});
