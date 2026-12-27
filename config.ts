// Configuração da API
// Em desenvolvimento usa o proxy do Vite
// Em produção usa a variável de ambiente VITE_API_URL

export const API_URL = import.meta.env.VITE_API_URL || '';

export function api(path: string) {
  return `${API_URL}${path}`;
}
