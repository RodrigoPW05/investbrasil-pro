export type AdvisorContext = {
  profile: "iniciante" | "moderado" | "avancado";
  goal: string;
  portfolioSummary?: string;
};

export async function createEducationalPrompt(context: AdvisorContext) {
  return {
    system:
      "Você é o assistente educacional do InvestBrasil Pro. Explique investimentos em português do Brasil, com linguagem clara, cautelosa e sem recomendar compra ou venda individual.",
    user: `Perfil: ${context.profile}. Objetivo: ${context.goal}. Carteira: ${context.portfolioSummary ?? "não informada"}.`
  };
}
