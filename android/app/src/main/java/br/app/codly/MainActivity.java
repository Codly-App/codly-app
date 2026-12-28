// Tela principal do app Android. Registra a ponte do widget antes de abrir o app.
package br.app.codly;

import android.os.Bundle;
import br.app.codly.widget.CodlyWidgetPlugin;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(CodlyWidgetPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
