// Bancos de exemplo usados nos exercícios de escrever consulta. Cada nome (como "escola") vira um
// banco novo a cada execução. As tabelas e colunas são descritas no enunciado do exercício.
export const DATASETS: Record<string, string> = {
    escola: `
        CREATE TABLE alunos (id INTEGER PRIMARY KEY, nome TEXT, cidade TEXT, idade INTEGER, indicado_por INTEGER);
        CREATE TABLE cursos (id INTEGER PRIMARY KEY, titulo TEXT, preco REAL);
        CREATE TABLE matriculas (aluno_id INTEGER, curso_id INTEGER, nota INTEGER, data TEXT);
        INSERT INTO alunos VALUES
            (1, 'Ana', 'Fortaleza', 22, NULL),
            (2, 'Bruno', 'Recife', 25, 1),
            (3, 'Carla', 'Fortaleza', 19, 1),
            (4, 'Diego', 'Salvador', 30, 2),
            (5, 'Elisa', 'Recife', 28, 3),
            (6, 'Fabio', 'Natal', 35, NULL);
        INSERT INTO cursos VALUES
            (1, 'SQL', 100),
            (2, 'JavaScript', 150),
            (3, 'Python', 120),
            (4, 'Design', 90);
        INSERT INTO matriculas VALUES
            (1, 1, 9, '2026-01-10'),
            (2, 1, 7, '2026-01-12'),
            (3, 1, 6, '2026-01-15'),
            (4, 2, 8, '2026-02-01'),
            (5, 2, 10, '2026-02-03'),
            (6, 3, 5, '2026-02-10'),
            (1, 3, 7, '2026-03-01'),
            (5, 1, 9, '2026-03-05');
    `,
};
