import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { buscarProduto } from '../api';
import { INTERVALO_ATUALIZACAO } from '../config';
import { garantirDuasAvaliacoes } from '../services/avaliacoes';

export default function DetalheScreen({ route }) {
  const produtoId = route.params?.id;
  const [produto, setProduto] = useState(null);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [erroAvaliacoes, setErroAvaliacoes] = useState(null);

  useEffect(() => {
    if (!produtoId) return;

    let ativo = true;
    buscarProduto(produtoId).then(setProduto);
    garantirDuasAvaliacoes(produtoId)
      .then((resultado) => {
        if (ativo) setAvaliacoes(resultado);
      })
      .catch((erro) => {
        if (ativo) setErroAvaliacoes(erro.message);
      });

    // atualiza o preco enquanto a tela esta aberta
    const intervalo = setInterval(() => {
      buscarProduto(produtoId).then(setProduto);
    }, INTERVALO_ATUALIZACAO);

    return () => {
      ativo = false;
      clearInterval(intervalo);
    };
  }, [produtoId]);

  if (!produto) return <ActivityIndicator style={styles.container} />;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{produto.title}</Text>
      <Text>{produto.description}</Text>
      <Text>R$ {produto.price}</Text>

      <Text style={styles.subtitulo}>Avaliações</Text>
      {erroAvaliacoes && <Text>Erro ao carregar avaliações: {erroAvaliacoes}</Text>}
      {avaliacoes.map((a) => (
        <Text key={a.id}>{'★'.repeat(a.note)} {a.comentario}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', marginTop: 16, marginBottom: 4 },
});
