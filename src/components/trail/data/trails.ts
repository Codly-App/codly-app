// Reúne as trilhas de todos os cursos, pelo id do curso. Curso novo só aparece aqui depois de registrado.
import { JS_ADVANCED_TRAIL } from "@/components/trail/data/js-avancado-trail";
import { JS_TRAIL } from "@/components/trail/data/js-trail";
import { SQL_ADVANCED_TRAIL } from "@/components/trail/data/sql-avancado-trail";
import { SQL_TRAIL } from "@/components/trail/data/sql-trail";
import type { Trail } from "@/components/trail/types";

export const TRAILS: Record<string, Trail | undefined> = {
    "sql-basico": SQL_TRAIL,
    "js-basico": JS_TRAIL,
    "sql-avancado": SQL_ADVANCED_TRAIL,
    "js-avancado": JS_ADVANCED_TRAIL,
};
