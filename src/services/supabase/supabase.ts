/**
 * PREPARAÇÃO PARA INTEGRAÇÃO COM SUPABASE
 * 
 * Para ativar o Supabase futuramente:
 * 1. Instale o pacote: npm install @supabase/supabase-js
 * 2. Descomente o código abaixo e configure as variáveis de ambiente (.env)
 */

/*
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase URL ou Anon Key não configurados.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Exemplos de serviços futuros:
// - Auth: supabase.auth.signUp()
// - Database: supabase.from('leads').insert([{ email: '...' }])
// - Storage: supabase.storage.from('avatars').upload(...)
*/

export const supabasePlaceholder = "Pronto para integração";