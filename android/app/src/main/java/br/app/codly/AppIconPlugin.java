// Troca a cor do widget e do ícone do app, ligando o atalho da cor escolhida e desligando os outros.
// O ícone só troca quando o app sai da tela, para o Android não fechá-lo durante o uso.
package br.app.codly;

import android.content.ComponentName;
import android.content.pm.PackageManager;
import br.app.codly.widget.WidgetColor;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Arrays;
import java.util.List;

@CapacitorPlugin(name = "AppIcon")
public class AppIconPlugin extends Plugin {
    private static final List<String> COLORS = Arrays.asList("purple", "blue", "green", "gray", "yellow", "cyberpunk", "reino", "aurora", "floresta", "inferno");
    private String pending;

    @PluginMethod
    public void setColor(PluginCall call) {
        String color = call.getString("color");

        if (color == null || !COLORS.contains(color)) {
            call.reject("Cor desconhecida.");
            return;
        }

        pending = color;
        WidgetColor.save(getContext(), color);
        call.resolve();
    }

    @Override
    protected void handleOnStop() {
        super.handleOnStop();

        if (pending == null) return;

        setState(pending, PackageManager.COMPONENT_ENABLED_STATE_ENABLED);

        for (String color : COLORS) {
            if (!color.equals(pending)) setState(color, PackageManager.COMPONENT_ENABLED_STATE_DISABLED);
        }

        pending = null;
    }

    private void setState(String color, int state) {
        String name = "br.app.codly.Icon" + Character.toUpperCase(color.charAt(0)) + color.substring(1);
        ComponentName component = new ComponentName(getContext(), name);
        PackageManager manager = getContext().getPackageManager();

        if (manager.getComponentEnabledSetting(component) != state) {
            manager.setComponentEnabledSetting(component, state, PackageManager.DONT_KILL_APP);
        }
    }
}
