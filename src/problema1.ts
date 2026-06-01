export interface Order {
    id: string;
    totalAmount: number;
}

export interface IShippingCalculator {
    calculate(order: Order): number;
}

export interface IPaymentProcessor {
    process(amount: number): void;
}

export interface INotificationService {
    send(message: string): void;
}

export class StandardShipping implements IShippingCalculator {
    calculate(order: Order): number { return 10; }
}

export class ExpressShipping implements IShippingCalculator {
    calculate(order: Order): number { return 25; }
}

export class PayPalProcessor implements IPaymentProcessor {
    process(amount: number): void {
        console.log(`Procesando pago de $${amount} vía PayPal...`);
    }
}

export class CreditCardProcessor implements IPaymentProcessor {
    process(amount: number): void {
        console.log(`Cargando $${amount} a la tarjeta de crédito...`);
    }
}

export class EmailNotificationService implements INotificationService {
    send(message: string): void {
        console.log(`Email enviado: ${message}`);
    }
}

export class OrderService {
    processOrder(
        order: Order, 
        shipping: IShippingCalculator, 
        payment: IPaymentProcessor, 
        notifier: INotificationService
    ): string {
        const shippingCost = shipping.calculate(order);
        const finalAmount = order.totalAmount + shippingCost;
        payment.process(finalAmount);
        notifier.send(`Su pedido ${order.id} ha sido procesado.`);
        return `Procesado:$${finalAmount}`;
    }
}