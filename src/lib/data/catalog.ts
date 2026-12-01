import type { Integration } from "@/lib/types";

/** Catálogo de integrações (dados de demonstração). */
export const CATALOG: Integration[] = [
  { id: "gmail", name: "Gmail", category: "Email", tools: 87, color: "#b9442f" },
  { id: "outlook", name: "Outlook", category: "Email", tools: 93, color: "#1f5f9e" },
  { id: "google-calendar", name: "Google Agenda", category: "Produtividade", tools: 42, color: "#2f6fb0" },
  { id: "notion", name: "Notion", category: "Produtividade", tools: 128, color: "#2b2b2b" },
  { id: "airtable", name: "Airtable", category: "Dados", tools: 88, color: "#b8860b" },
  { id: "postgres", name: "PostgreSQL", category: "Dados", tools: 37, color: "#33608f" },
  { id: "slack", name: "Slack", category: "Comunicação", tools: 214, color: "#5b2d5e" },
  { id: "teams", name: "Microsoft Teams", category: "Comunicação", tools: 151, color: "#4b4f9c" },
  { id: "discord", name: "Discord", category: "Comunicação", tools: 133, color: "#4a55b0" },
  { id: "whatsapp", name: "WhatsApp Business", category: "Comunicação", tools: 58, color: "#2a7a4b" },
  { id: "stripe", name: "Stripe", category: "Pagamentos", tools: 389, color: "#5146b8" },
  { id: "mercado-pago", name: "Mercado Pago", category: "Pagamentos", tools: 143, color: "#1d76b8" },
  { id: "linear", name: "Linear", category: "Projetos", tools: 96, color: "#4b4fa8" },
  { id: "jira", name: "Jira", category: "Projetos", tools: 301, color: "#1d5fb8" },
  { id: "asana", name: "Asana", category: "Projetos", tools: 165, color: "#b8475a" },
  { id: "trello", name: "Trello", category: "Projetos", tools: 77, color: "#1f6fa8" },
  { id: "hubspot", name: "HubSpot", category: "CRM", tools: 1156, color: "#c2532d" },
  { id: "salesforce", name: "Salesforce", category: "CRM", tools: 1320, color: "#1b7bb5" },
  { id: "pipedrive", name: "Pipedrive", category: "CRM", tools: 233, color: "#2b6b3f" },
  { id: "github", name: "GitHub", category: "Desenvolvimento", tools: 642, color: "#24292f" },
  { id: "gitlab", name: "GitLab", category: "Desenvolvimento", tools: 498, color: "#b4512a" },
  { id: "figma", name: "Figma", category: "Design", tools: 49, color: "#a3392f" },
  { id: "google-drive", name: "Google Drive", category: "Arquivos", tools: 61, color: "#2e7d4f" },
  { id: "dropbox", name: "Dropbox", category: "Arquivos", tools: 54, color: "#1f5fbf" },
  { id: "zendesk", name: "Zendesk", category: "Atendimento", tools: 410, color: "#1f4a43" },
  { id: "intercom", name: "Intercom", category: "Atendimento", tools: 198, color: "#1f5ea8" },
  { id: "shopify", name: "Shopify", category: "E-commerce", tools: 512, color: "#4e7a2a" },
  { id: "vtex", name: "VTEX", category: "E-commerce", tools: 267, color: "#b3265a" },
  { id: "rd-station", name: "RD Station", category: "Marketing", tools: 176, color: "#1f6b8a" },
  { id: "mailchimp", name: "Mailchimp", category: "Marketing", tools: 121, color: "#8a6a12" },
  { id: "omie", name: "Omie", category: "ERP", tools: 189, color: "#2a5d8f" },
  { id: "conta-azul", name: "Conta Azul", category: "ERP", tools: 112, color: "#1b5fa3" },
];

export function findIntegration(id: string): Integration | undefined {
  return CATALOG.find((item) => item.id === id);
}
