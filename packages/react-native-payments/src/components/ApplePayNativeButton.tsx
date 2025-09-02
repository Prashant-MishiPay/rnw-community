import { requireNativeComponent, ViewStyle, Platform, StyleProp } from 'react-native';
import React from 'react';

interface ApplePayButtonProps {
  style?: StyleProp<ViewStyle>;
}

const RCTApplePayButtonView = requireNativeComponent<ApplePayButtonProps>('ApplePayButtonView');

export const ApplePayButton = ({ style }: ApplePayButtonProps) => {
  if (Platform.OS !== 'ios') return null;
  return <RCTApplePayButtonView style={style} />;
};