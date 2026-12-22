// Cadastra o aparelho para notificações depois do login, se o aluno deixou alguma delas ligada.
import { useEffect } from "react";
import { useSettings } from "@/hooks/useSettings";
import { registerPush } from "@/lib/push";

export function usePushRegistration() {
    const { data, dataUpdatedAt } = useSettings();
    const { achievements, friendActivity, dailyReminder } = data.notifications;
    const wanted = achievements || friendActivity || dailyReminder;
    const loaded = dataUpdatedAt > 0;

    useEffect(() => {
        if (!loaded || !wanted) return;

        registerPush().catch(() => undefined);
    }, [loaded, wanted]);
}
