import { addDoc, collection, doc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { db } from './firebase';

export async function listarAvaliacoes(produtoId) {
  const consulta = query(collection(db, 'avaliacoes'), where('produtoId', '==', Number(produtoId)));
  const resultado = await getDocs(consulta);
  return resultado.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export async function garantirDuasAvaliacoes(produtoId) {
  const id = Number(produtoId);
  const atuais = await listarAvaliacoes(id);
  if (atuais.length >= 2) return atuais;

  const exemplos = [
    { note: 5, comentario: 'Avaliacao de demonstracao: gostei muito do produto.' },
    { note: 4, comentario: 'Avaliacao de demonstracao: bom produto e boa qualidade.' },
  ];

  for (let indice = 0; indice < exemplos.length && atuais.length < 2; indice += 1) {
    const referencia = doc(db, 'avaliacoes', `demo-${id}-${indice + 1}`);
    if (atuais.some((avaliacao) => avaliacao.id === referencia.id)) continue;

    await setDoc(referencia, {
      produtoId: id,
      ...exemplos[indice],
    });
    atuais.push({ id: referencia.id, produtoId: id, ...exemplos[indice] });
  }

  return listarAvaliacoes(id);
}

export async function registrarAvaliacao({ produtoId, note, comentario }) {
  const id = Number(produtoId);

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('O ID do produto deve ser um inteiro positivo.');
  }
  if (!Number.isInteger(note) || note < 1 || note > 5) {
    throw new Error('A nota deve ser um inteiro entre 1 e 5.');
  }
  if (typeof comentario !== 'string') {
    throw new Error('O comentario deve ser um texto.');
  }
  const texto = comentario.trim();
  if (!texto) {
    throw new Error('O comentario nao pode ficar vazio.');
  }

  const referencia = await addDoc(collection(db, 'avaliacoes'), {
    produtoId: id,
    note,
    comentario: texto,
  });

  return referencia.id;
}
