// Reúne as trilhas de todos os cursos, pelo id do curso. Curso novo só aparece aqui depois de registrado.
import { HTML_CSS_TRAIL } from "@/components/trail/data/html-css-trail";
import { JAVA_TRAIL } from "@/components/trail/data/java-trail";
import { JS_ADVANCED_TRAIL } from "@/components/trail/data/js-avancado-trail";
import { JS_TRAIL } from "@/components/trail/data/js-trail";
import { LOGIC_TRAIL } from "@/components/trail/data/logica-trail";
import { POSTGRES_ADVANCED_TRAIL } from "@/components/trail/data/postgres-avancado-trail";
import { POSTGRES_BASIC_TRAIL } from "@/components/trail/data/postgres-basico-trail";
import { POSTGRES_INTERMEDIATE_TRAIL } from "@/components/trail/data/postgres-intermediario-trail";
import { PYTHON_TRAIL } from "@/components/trail/data/python-trail";
import { SQL_ADVANCED_TRAIL } from "@/components/trail/data/sql-avancado-trail";
import { SQL_TRAIL } from "@/components/trail/data/sql-trail";
import type { Trail } from "@/components/trail/types";

export const TRAILS: Record<string, Trail | undefined> = {
    "logica-programacao": LOGIC_TRAIL,
    "sql-basico": SQL_TRAIL,
    "js-basico": JS_TRAIL,
    "sql-avancado": SQL_ADVANCED_TRAIL,
    "js-avancado": JS_ADVANCED_TRAIL,
    "python-basico": PYTHON_TRAIL,
    "html-css": HTML_CSS_TRAIL,
    "java-basico": JAVA_TRAIL,
    "postgres-basico": POSTGRES_BASIC_TRAIL,
    "postgres-intermediario": POSTGRES_INTERMEDIATE_TRAIL,
    "postgres-avancado": POSTGRES_ADVANCED_TRAIL,
};
