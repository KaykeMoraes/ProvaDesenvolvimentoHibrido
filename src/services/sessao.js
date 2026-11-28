import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const CHAVE_TOKEN = 'token';

export async function guardarToken(token) {
  if (typeof token !== 'string' || !token.trim()) {
    throw new Error('O token deve ser um texto nao vazio.');
  }

  await SecureStore.setItemAsync(CHAVE_TOKEN, token);
  await AsyncStorage.removeItem(CHAVE_TOKEN);
  return token;
}

export async function obterToken() {
  const token = await SecureStore.getItemAsync(CHAVE_TOKEN);
  await AsyncStorage.removeItem(CHAVE_TOKEN);
  return token;
}

export async function limparToken() {
  await SecureStore.deleteItemAsync(CHAVE_TOKEN);
  await AsyncStorage.removeItem(CHAVE_TOKEN);
}
