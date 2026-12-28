// Widget da tela inicial: o Android chama esta classe para desenhar e apagar cada widget.
package br.app.codly.widget;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;

public class CodlyWidgetProvider extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] widgetIds) {
        for (int id : widgetIds) WidgetRenderer.update(context, manager, id);
    }

    @Override
    public void onDeleted(Context context, int[] widgetIds) {
        for (int id : widgetIds) WidgetStore.forget(context, id);
    }
}
