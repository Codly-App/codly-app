import { JS_TRAIL } from "@/components/trail/data/js-trail";
import { SQL_TRAIL } from "@/components/trail/data/sql-trail";
import type { Trail } from "@/components/trail/types";

export const TRAILS: Record<string, Trail | undefined> = {
    "sql-basico": SQL_TRAIL,
    "js-basico": JS_TRAIL,
};
