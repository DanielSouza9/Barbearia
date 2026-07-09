// ============================================================
//  CONFIGURAÇÃO DO SUPABASE
//  Você vai substituir esses dois valores depois de criar
//  sua conta no Supabase (instruções no README.md)
// ============================================================
const SUPABASE_URL = 'https://tdepwavrfdvdagmyflfw.supabase.co/rest/v1/';
const SUPABASE_KEY = 'sb_publishable_-WhTOGcuRv6U0RypzU4n-w_Zmzzwy-0';

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_KEY);
