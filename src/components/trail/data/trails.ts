// Reúne as trilhas de todos os cursos, pelo id do curso. Curso novo só aparece aqui depois de registrado.

import { C_AVANCADO_TRAIL } from "@/components/trail/data/c-avancado-trail";
import { C_BASICO_TRAIL } from "@/components/trail/data/c-basico-trail";
import { C_INTERMEDIARIO_TRAIL } from "@/components/trail/data/c-intermediario-trail";
import { CSHARP_AVANCADO_TRAIL } from "@/components/trail/data/csharp-avancado-trail";
import { CSHARP_BASICO_TRAIL } from "@/components/trail/data/csharp-basico-trail";
import { CSHARP_INTERMEDIARIO_TRAIL } from "@/components/trail/data/csharp-intermediario-trail";
import { GO_AVANCADO_TRAIL } from "@/components/trail/data/go-avancado-trail";
import { GO_BASICO_TRAIL } from "@/components/trail/data/go-basico-trail";
import { GO_INTERMEDIARIO_TRAIL } from "@/components/trail/data/go-intermediario-trail";
import { HTML_CSS_AVANCADO_TRAIL } from "@/components/trail/data/html-css-avancado-trail";
import { HTML_CSS_INTERMEDIARIO_TRAIL } from "@/components/trail/data/html-css-intermediario-trail";
import { HTML_CSS_TRAIL } from "@/components/trail/data/html-css-trail";
import { JAVA_AVANCADO_TRAIL } from "@/components/trail/data/java-avancado-trail";
import { JAVA_INTERMEDIARIO_TRAIL } from "@/components/trail/data/java-intermediario-trail";
import { JAVA_TRAIL } from "@/components/trail/data/java-trail";
import { JS_ADVANCED_TRAIL } from "@/components/trail/data/js-avancado-trail";
import { JS_INTERMEDIARIO_TRAIL } from "@/components/trail/data/js-intermediario-trail";
import { JS_TRAIL } from "@/components/trail/data/js-trail";
import { LOGICA_AVANCADO_TRAIL } from "@/components/trail/data/logica-avancado-trail";
import { LOGICA_INTERMEDIARIO_TRAIL } from "@/components/trail/data/logica-intermediario-trail";
import { LOGIC_TRAIL } from "@/components/trail/data/logica-trail";
import { POSTGRES_ADVANCED_TRAIL } from "@/components/trail/data/postgres-avancado-trail";
import { POSTGRES_BASIC_TRAIL } from "@/components/trail/data/postgres-basico-trail";
import { POSTGRES_INTERMEDIATE_TRAIL } from "@/components/trail/data/postgres-intermediario-trail";
import { PYTHON_AVANCADO_TRAIL } from "@/components/trail/data/python-avancado-trail";
import { PYTHON_INTERMEDIARIO_TRAIL } from "@/components/trail/data/python-intermediario-trail";
import { PYTHON_TRAIL } from "@/components/trail/data/python-trail";
import { REACT_AVANCADO_TRAIL } from "@/components/trail/data/react-avancado-trail";
import { REACT_BASICO_TRAIL } from "@/components/trail/data/react-basico-trail";
import { REACT_INTERMEDIARIO_TRAIL } from "@/components/trail/data/react-intermediario-trail";
import { SQL_ADVANCED_TRAIL } from "@/components/trail/data/sql-avancado-trail";
import { SQL_INTERMEDIARIO_TRAIL } from "@/components/trail/data/sql-intermediario-trail";
import { SQL_TRAIL } from "@/components/trail/data/sql-trail";
import { TYPESCRIPT_AVANCADO_TRAIL } from "@/components/trail/data/typescript-avancado-trail";
import { TYPESCRIPT_BASICO_TRAIL } from "@/components/trail/data/typescript-basico-trail";
import { TYPESCRIPT_INTERMEDIARIO_TRAIL } from "@/components/trail/data/typescript-intermediario-trail";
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
    "c-avancado": C_AVANCADO_TRAIL,
    "c-basico": C_BASICO_TRAIL,
    "c-intermediario": C_INTERMEDIARIO_TRAIL,
    "csharp-avancado": CSHARP_AVANCADO_TRAIL,
    "csharp-basico": CSHARP_BASICO_TRAIL,
    "csharp-intermediario": CSHARP_INTERMEDIARIO_TRAIL,
    "go-avancado": GO_AVANCADO_TRAIL,
    "go-basico": GO_BASICO_TRAIL,
    "go-intermediario": GO_INTERMEDIARIO_TRAIL,
    "html-css-avancado": HTML_CSS_AVANCADO_TRAIL,
    "html-css-intermediario": HTML_CSS_INTERMEDIARIO_TRAIL,
    "java-avancado": JAVA_AVANCADO_TRAIL,
    "java-intermediario": JAVA_INTERMEDIARIO_TRAIL,
    "js-intermediario": JS_INTERMEDIARIO_TRAIL,
    "logica-avancado": LOGICA_AVANCADO_TRAIL,
    "logica-intermediario": LOGICA_INTERMEDIARIO_TRAIL,
    "python-avancado": PYTHON_AVANCADO_TRAIL,
    "python-intermediario": PYTHON_INTERMEDIARIO_TRAIL,
    "react-avancado": REACT_AVANCADO_TRAIL,
    "react-basico": REACT_BASICO_TRAIL,
    "react-intermediario": REACT_INTERMEDIARIO_TRAIL,
    "sql-intermediario": SQL_INTERMEDIARIO_TRAIL,
    "typescript-avancado": TYPESCRIPT_AVANCADO_TRAIL,
    "typescript-basico": TYPESCRIPT_BASICO_TRAIL,
    "typescript-intermediario": TYPESCRIPT_INTERMEDIARIO_TRAIL,
};
