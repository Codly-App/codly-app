// Monta o desenho do widget com os itens escolhidos e os últimos números recebidos do app.
package br.app.codly.widget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.view.View;
import android.widget.RemoteViews;
import br.app.codly.MainActivity;
import br.app.codly.R;
import java.util.Set;

final class WidgetRenderer {
    private static final int FLAGS = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;

    private WidgetRenderer() {}

    static void updateAll(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        ComponentName provider = new ComponentName(context, CodlyWidgetProvider.class);

        for (int id : manager.getAppWidgetIds(provider)) update(context, manager, id);
    }

    static void update(Context context, AppWidgetManager manager, int widgetId) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.codly_widget);
        SharedPreferences data = WidgetStore.prefs(context);
        Set<String> items = WidgetStore.items(context, widgetId);
        boolean signedIn = data.contains("day");
        boolean sameDay = WidgetStore.today().equals(data.getString("day", ""));
        int earned = sameDay ? data.getInt("earned", 0) : 0;
        int target = Math.max(data.getInt("target", 1), 1);
        String course = data.getString(WidgetStore.COURSE, "");

        views.setViewVisibility(R.id.widget_empty, signedIn ? View.GONE : View.VISIBLE);
        row(views, R.id.widget_streak, signedIn && items.contains(WidgetStore.STREAK),
                "🔥 " + data.getInt(WidgetStore.STREAK, 0) + " dias seguidos");
        row(views, R.id.widget_goal, signedIn && items.contains(WidgetStore.GOAL),
                "🎯 Meta de hoje: " + earned + "/" + target + " XP");
        views.setViewVisibility(R.id.widget_progress,
                signedIn && items.contains(WidgetStore.GOAL) ? View.VISIBLE : View.GONE);
        views.setProgressBar(R.id.widget_progress, target, Math.min(earned, target), false);
        row(views, R.id.widget_course, signedIn && items.contains(WidgetStore.COURSE) && !course.isEmpty(),
                "📘 " + course);
        row(views, R.id.widget_level, signedIn && items.contains(WidgetStore.LEVEL),
                "⭐ Nível " + data.getInt(WidgetStore.LEVEL, 1));
        row(views, R.id.widget_xp, signedIn && items.contains(WidgetStore.XP),
                "⚡ " + data.getInt(WidgetStore.XP, 0) + " XP no total");
        row(views, R.id.widget_freezes, signedIn && items.contains(WidgetStore.FREEZES),
                "🛡 Protetores: " + data.getInt(WidgetStore.FREEZES, 0));

        Intent open = new Intent(context, MainActivity.class);
        views.setOnClickPendingIntent(R.id.widget_root, PendingIntent.getActivity(context, 0, open, FLAGS));
        views.setOnClickPendingIntent(R.id.widget_settings, configure(context, widgetId));
        manager.updateAppWidget(widgetId, views);
    }

    private static void row(RemoteViews views, int id, boolean visible, String text) {
        views.setViewVisibility(id, visible ? View.VISIBLE : View.GONE);
        views.setTextViewText(id, text);
    }

    private static PendingIntent configure(Context context, int widgetId) {
        Intent intent = new Intent(context, WidgetConfigActivity.class)
                .putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId)
                .setData(Uri.parse("codly://widget/" + widgetId));

        return PendingIntent.getActivity(context, widgetId, intent, FLAGS);
    }
}
