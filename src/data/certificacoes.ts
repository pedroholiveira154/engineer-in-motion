/**
 * Certificações e cursos complementares.
 * Para adicionar um certificado, basta incluir um objeto nesta lista
 * (e, se quiser, colocar a imagem/PDF em /public/certificados/).
 * Nenhum componente ou CSS precisa ser alterado.
 *
 * Campos opcionais vazios ("") ou ausentes simplesmente não aparecem na tela.
 *
 * Exemplo (não é um certificado real):
 * {
 *   id: "nome-unico",
 *   titulo: "Nome do certificado",
 *   instituicao: "Instituição emissora",
 *   data: "2026",
 *   categoria: "Segurança",
 *   descricao: "Descrição opcional",
 *   imagem: "/certificados/nome-unico.png",
 *   arquivo: "/certificados/nome-unico.pdf",
 *   link: "https://link-de-validacao",
 * },
 */

export type Certificacao = {
  id: string;
  titulo: string;
  instituicao: string;
  data: string;
  categoria?: string;
  descricao?: string;
  /** Imagem do certificado (png/jpg/webp) */
  imagem?: string;
  /** Arquivo do certificado (ex.: PDF) */
  arquivo?: string;
  /** Link de validação, quando disponível */
  link?: string;
};

export const certificacoes: Certificacao[] = [];
