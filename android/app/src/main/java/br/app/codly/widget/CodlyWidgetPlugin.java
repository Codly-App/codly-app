// Ponte entre o app e o widget: recebe os números, limpa ao sair e pede para fixar o widget.
package br.app.codly.widget;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "CodlyWidget")
public class CodlyWidgetPlugin extends Plugin {
    @PluginMethod
    public void update(PluginCall call) {
        WidgetStore.prefs(getContext()).edit()
                .putString("day", WidgetStore.today())
                .putInt(WidgetStore.STREAK, call.getInt("streak", 0))
                .putInt(WidgetStore.XP, call.getInt("xp", 0))
                .putInt(WidgetStore.LEVEL, call.getInt("level", 1))
                .putInt(WidgetStore.FREEZES, call.getInt("freezes", 0))
                .putInt("earned", call.getInt("earned", 0))
                .putInt("target", call.getInt("target", 1))
                .putString(WidgetStore.COURSE, call.getString("course", ""))
                .apply();
        WidgetRenderer.updateAll(getContext());
        call.resolve();
    }

    @PluginMethod
    public void clear(PluginCall call) {
        WidgetStore.clearData(getContext());
        WidgetRenderer.updateAll(getContext());
        call.resolve();
    }

    @PluginMethod
    public void pin(PluginCall call) {
        boolean requested = false;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            AppWidgetManager manager = AppWidgetManager.getInstance(getContext());
            ComponentName provider = new ComponentName(getContext(), CodlyWidgetProvider.class);

            requested = manager.isRequestPinAppWidgetSupported()
                    && manager.requestPinAppWidget(provider, null, null);
        }

        call.resolve(new JSObject().put("requested", requested));
    }
}
