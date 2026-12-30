// Cor do tema no widget: guarda a escolha feita no app e diz qual fundo desenhar.
package br.app.codly.widget;

import android.content.Context;
import br.app.codly.R;

public final class WidgetColor {
    private static final String KEY = "color";

    private WidgetColor() {}

    public static void save(Context context, String color) {
        WidgetStore.prefs(context).edit().putString(KEY, color).apply();
        WidgetRenderer.updateAll(context);
    }

    static int background(Context context) {
        switch (WidgetStore.prefs(context).getString(KEY, "purple")) {
            case "blue":
                return R.drawable.widget_background_blue;
            case "green":
                return R.drawable.widget_background_green;
            case "gray":
                return R.drawable.widget_background_gray;
            case "yellow":
                return R.drawable.widget_background_yellow;
            case "cyberpunk":
                return R.drawable.widget_background_cyberpunk;
            case "reino":
                return R.drawable.widget_background_reino;
            case "aurora":
                return R.drawable.widget_background_aurora;
            case "floresta":
                return R.drawable.widget_background_floresta;
            case "inferno":
                return R.drawable.widget_background_inferno;
            default:
                return R.drawable.widget_background;
        }
    }
}
