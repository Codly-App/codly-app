// Agenda ou cancela o lembrete diário de estudo no celular.
import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";

const REMINDER_ID = 1001;
const REMINDER_HOUR = 19;

async function schedule() {
    await LocalNotifications.schedule({
        notifications: [
            {
                id: REMINDER_ID,
                title: "Hora de estudar!",
                body: "Estude um pouco hoje e mantenha sua sequência no Codly.",
                schedule: {
                    on: { hour: REMINDER_HOUR, minute: 0 },
                    allowWhileIdle: true,
                },
            },
        ],
    });
}

export async function syncStudyReminder(enabled: boolean) {
    if (!Capacitor.isNativePlatform()) return;

    if (!enabled) {
        await LocalNotifications.cancel({
            notifications: [{ id: REMINDER_ID }],
        });
        return;
    }

    const { display } = await LocalNotifications.checkPermissions();

    if (display === "granted") await schedule();
}

export async function askStudyReminderPermission() {
    if (!Capacitor.isNativePlatform()) return;

    const { display } = await LocalNotifications.requestPermissions();

    if (display === "granted") await schedule();
}
