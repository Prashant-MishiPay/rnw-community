import { requireNativeComponent, ViewStyle, Platform } from 'react-native';
import React from 'react';

type GooglePayButtonViewProps = {
  style?: ViewStyle;
};

const RCTGooglePayButtonView = requireNativeComponent<GooglePayButtonViewProps>('GooglePayButtonView');

export const GooglePayButton = ({ style }: { style?: ViewStyle }) => {
  if (Platform.OS !== 'android') return null;
  return <RCTGooglePayButtonView style={style} />;
};
