// Tela principal do app Android. Registra as pontes do widget e do ícone antes de abrir o app.
package br.app.codly;

import android.os.Bundle;
import br.app.codly.widget.CodlyWidgetPlugin;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(CodlyWidgetPlugin.class);
        registerPlugin(AppIconPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
