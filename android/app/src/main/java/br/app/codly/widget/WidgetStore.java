// Guarda no aparelho os números que o widget mostra e o que cada widget escolheu exibir.
package br.app.codly.widget;

import android.content.Context;
import android.content.SharedPreferences;
import java.text.SimpleDateFormat;
import java.util.Arrays;
import java.util.Date;
import java.util.HashSet;
import java.util.Locale;
import java.util.Set;

final class WidgetStore {
    static final String STREAK = "streak";
    static final String GOAL = "goal";
    static final String COURSE = "course";
    static final String LEVEL = "level";
    static final String XP = "xp";
    static final String FREEZES = "freezes";

    private static final String FILE = "codly_widget";
    private static final Set<String> DEFAULT_ITEMS = new HashSet<>(Arrays.asList(STREAK, GOAL, COURSE));

    private WidgetStore() {}

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences(FILE, Context.MODE_PRIVATE);
    }

    static String today() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    static Set<String> items(Context context, int widgetId) {
        return new HashSet<>(prefs(context).getStringSet("items_" + widgetId, DEFAULT_ITEMS));
    }

    static void saveItems(Context context, int widgetId, Set<String> items) {
        prefs(context).edit().putStringSet("items_" + widgetId, items).apply();
    }

    static void forget(Context context, int widgetId) {
        prefs(context).edit().remove("items_" + widgetId).apply();
    }

    static void clearData(Context context) {
        prefs(context).edit()
                .remove("day").remove(STREAK).remove(XP).remove(LEVEL).remove(FREEZES)
                .remove("earned").remove("target").remove(COURSE)
                .apply();
    }
}
