// Tela em que a pessoa marca o que quer ver no widget.
package br.app.codly.widget;

import android.appwidget.AppWidgetManager;
import android.content.Intent;
import android.os.Bundle;
import android.widget.CheckBox;
import androidx.appcompat.app.AppCompatActivity;
import br.app.codly.R;
import java.util.HashSet;
import java.util.Set;

public class WidgetConfigActivity extends AppCompatActivity {
    private final String[] keys = {
        WidgetStore.STREAK, WidgetStore.GOAL, WidgetStore.COURSE,
        WidgetStore.LEVEL, WidgetStore.XP, WidgetStore.FREEZES,
    };
    private final int[] boxes = {
        R.id.check_streak, R.id.check_goal, R.id.check_course,
        R.id.check_level, R.id.check_xp, R.id.check_freezes,
    };

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        int widgetId = getIntent().getIntExtra(
                AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        Intent result = new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId);

        setResult(RESULT_CANCELED, result);
        if (widgetId == AppWidgetManager.INVALID_APPWIDGET_ID) {
            finish();
            return;
        }

        setContentView(R.layout.widget_config);
        Set<String> saved = WidgetStore.items(this, widgetId);

        for (int i = 0; i < keys.length; i++) {
            ((CheckBox) findViewById(boxes[i])).setChecked(saved.contains(keys[i]));
        }

        findViewById(R.id.widget_save).setOnClickListener(view -> {
            Set<String> chosen = new HashSet<>();

            for (int i = 0; i < keys.length; i++) {
                if (((CheckBox) findViewById(boxes[i])).isChecked()) chosen.add(keys[i]);
            }

            WidgetStore.saveItems(this, widgetId, chosen);
            WidgetRenderer.update(this, AppWidgetManager.getInstance(this), widgetId);
            setResult(RESULT_OK, result);
            finish();
        });
    }
}
