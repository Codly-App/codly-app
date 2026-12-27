// Lista dos projetos guiados. Os ids e o número de etapas são os mesmos cadastrados na API.
import jsProject from "@/components/projects/data/js-carrinho.json";
import pythonProject from "@/components/projects/data/python-notas.json";
import sqlProject from "@/components/projects/data/sql-relatorio.json";
import webProject from "@/components/projects/data/web-cartao.json";
import { projectSchema } from "@/components/projects/schemas/project-schema";
import type { Project } from "@/components/projects/types";

export const PROJECTS: Project[] = [
    sqlProject,
    jsProject,
    pythonProject,
    webProject,
].map((project) => projectSchema.parse(project));
