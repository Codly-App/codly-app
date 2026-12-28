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

        boolean streak = signedIn && items.contains(WidgetStore.STREAK);
        boolean goal = signedIn && items.contains(WidgetStore.GOAL);
        boolean level = signedIn && items.contains(WidgetStore.LEVEL);
        boolean xp = signedIn && items.contains(WidgetStore.XP);
        boolean freezes = signedIn && items.contains(WidgetStore.FREEZES);

        views.setInt(R.id.widget_root, "setBackgroundResource", WidgetColor.background(context));
        show(views, R.id.widget_empty, !signedIn);
        show(views, R.id.widget_streak_box, streak);
        views.setTextViewText(R.id.widget_streak, "🔥 " + data.getInt(WidgetStore.STREAK, 0));
        show(views, R.id.widget_goal_box, goal);
        views.setTextViewText(R.id.widget_goal, earned + "/" + target + " XP");
        views.setProgressBar(R.id.widget_progress, target, Math.min(earned, target), false);
        row(views, R.id.widget_course, signedIn && items.contains(WidgetStore.COURSE) && !course.isEmpty(),
                "📘 " + course);
        show(views, R.id.widget_chips, level || xp || freezes);
        row(views, R.id.widget_level, level, "⭐ Nível " + data.getInt(WidgetStore.LEVEL, 1));
        row(views, R.id.widget_xp, xp, "⚡ " + data.getInt(WidgetStore.XP, 0) + " XP");
        row(views, R.id.widget_freezes, freezes, "🛡 " + data.getInt(WidgetStore.FREEZES, 0));

        Intent open = new Intent(context, MainActivity.class);
        views.setOnClickPendingIntent(R.id.widget_root, PendingIntent.getActivity(context, 0, open, FLAGS));
        views.setOnClickPendingIntent(R.id.widget_settings, configure(context, widgetId));
        manager.updateAppWidget(widgetId, views);
    }

    private static void show(RemoteViews views, int id, boolean visible) {
        views.setViewVisibility(id, visible ? View.VISIBLE : View.GONE);
    }

    private static void row(RemoteViews views, int id, boolean visible, String text) {
        show(views, id, visible);
        views.setTextViewText(id, text);
    }

    private static PendingIntent configure(Context context, int widgetId) {
        Intent intent = new Intent(context, WidgetConfigActivity.class)
                .putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId)
                .setData(Uri.parse("codly://widget/" + widgetId));

        return PendingIntent.getActivity(context, widgetId, intent, FLAGS);
    }
}
