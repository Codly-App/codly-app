// Códigos de exemplo com que o playground começa, um por linguagem.
export type PlaygroundLanguage = "sql" | "javascript" | "python" | "html";

export const LANGUAGES: { value: PlaygroundLanguage; label: string }[] = [
    { value: "sql", label: "SQL" },
    { value: "javascript", label: "JS" },
    { value: "python", label: "Python" },
    { value: "html", label: "HTML" },
];

export const SAMPLES: Record<PlaygroundLanguage, string> = {
    sql: "SELECT nome, cidade FROM alunos;",
    javascript: 'const nome = "Codly";\nconsole.log("Olá, " + nome);',
    python: 'nome = "Codly"\nprint("Olá,", nome)',
    html: '<h1 style="color: purple">Olá, Codly</h1>\n<p>Edite e veja ao lado.</p>',
};

export const SQL_TABLES =
    "Tabelas: alunos(id, nome, cidade, idade, indicado_por), cursos(id, titulo, preco), matriculas(aluno_id, curso_id, nota, data)";
