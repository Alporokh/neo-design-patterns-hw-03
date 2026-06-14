import { PaymentProvider } from "../../core/PaymentProvider";

export class ApplePaymentProvider implements PaymentProvider {
  authorize(amount: number): void {
    console.log(`[Apple Pay] Authorizing $${amount}`);
  }

  capture(transactionId: string): void {
    console.log(`[Apple Pay] Capturing transaction ${transactionId}`);
  }

  refund(transactionId: string): void {
    console.log(`[Apple Pay] Refunding transaction ${transactionId}`);
  }
}
