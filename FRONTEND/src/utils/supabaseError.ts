/**
 * Mensagem clara para erros do Supabase.
 * O erro do supabase-js é um objeto { message, code, details }, não um Error,
 * então `error instanceof Error` falhava e a tela mostrava só "Erro ao salvar".
 */
export function errorText(error: unknown): string {
  if (!error) return "";
  if (typeof error === "string") return error;
  if (typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message ?? "").trim();
  }
  return String(error);
}

export function errorCode(error: unknown): string {
  return error && typeof error === "object" && "code" in error
    ? String((error as { code?: unknown }).code ?? "")
    : "";
}

export function friendlyError(error: unknown, fallback: string): string {
  const text = errorText(error);
  const code = errorCode(error);
  if (code === "23505" || /duplicate key|unique constraint/i.test(text)) {
    if (/barras/i.test(text)) return "Já existe um produto com esse código de barras.";
    return "Esse registro já existe (valor repetido).";
  }
  if (/failed to fetch|networkerror|network request|fetch failed|load failed|timeout|aborted/i.test(text)) {
    return "Sem conexão com a internet ou o servidor demorou para responder. Confira a rede e tente de novo.";
  }
  if (/jwt|token|refresh|sess[aã]o inv[aá]lida/i.test(text) || code === "PGRST301") {
    return "Sua sessão expirou. Saia e entre de novo.";
  }
  if (code === "42501" || /row-level security|permission denied/i.test(text)) {
    return "Seu usuário não tem permissão para isso. Entre de novo ou fale com o administrador.";
  }
  return text || fallback;
}
