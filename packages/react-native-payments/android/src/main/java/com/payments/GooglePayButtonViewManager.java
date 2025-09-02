package com.payments;

import android.content.Context;
import android.widget.FrameLayout;
import android.view.View;
import java.util.List;
import java.util.Arrays;
import com.facebook.react.uimanager.ViewManager;
import com.facebook.react.uimanager.SimpleViewManager;
import com.facebook.react.uimanager.ThemedReactContext;
import com.google.android.gms.wallet.button.ButtonOptions;
import com.google.android.gms.wallet.button.PayButton;
import com.google.android.gms.wallet.button.PayButtonStyle;

public class GooglePayButtonViewManager extends SimpleViewManager<FrameLayout> {
    public static final String REACT_CLASS = "GooglePayButtonView";

    @Override
    public String getName() {
        return REACT_CLASS;
    }

    @Override
    protected FrameLayout createViewInstance(ThemedReactContext reactContext) {
        Context context = reactContext;

        // Create Google Pay button with default options
        ButtonOptions options = new ButtonOptions.Builder()
                .setButtonType(ButtonOptions.ButtonType.PAY)
                .setButtonStyle(PayButtonStyle.BLACK) // You can use WHITE or WHITE_OUTLINE
                .build();

        PayButton payButton = PayButton.create(context, options);
        FrameLayout container = new FrameLayout(context);
        container.addView(payButton);

        return container;
    }
}
