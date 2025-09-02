#import "ApplePayButtonViewManager.h"
#import <PassKit/PassKit.h>

@implementation ApplePayButtonViewManager

RCT_EXPORT_MODULE(ApplePayButtonView)

- (UIView *)view {
  PKPaymentButton *button = [[PKPaymentButton alloc] initWithPaymentButtonType:PKPaymentButtonTypeBuy
                                                              paymentButtonStyle:PKPaymentButtonStyleBlack];
  return button;
}

@end