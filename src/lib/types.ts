import type { LucideIcon } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type Asset = {
  ticker: string;
  nome: string;
  tipo: "Ação" | "FII" | "ETF" | "Cripto" | "Renda fixa";
  preco: number;
  variacao: number;
  dividendYield: number;
  risco: "Baixo" | "Médio" | "Alto";
  setor: string;
};

export type ChartPoint = {
  mes: string;
  carteira: number;
  ibovespa?: number;
  dividendos?: number;
};

export type EducationTopic = {
  titulo: string;
  resumo: string;
  detalhes: string;
  nivel: "Iniciante" | "Intermediário" | "Avançado";
};

export type TaxRule = {
  categoria: string;
  aliquota: string;
  isencao: string;
  responsabilidade: string;
  alerta: string;
};
