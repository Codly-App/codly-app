// Formato de cada seção da política: título, parágrafos e, se houver, uma lista.
export interface PolicyTopic {
    id: string;
    title: string;
    paragraphs: string[];
    items?: string[];
}
