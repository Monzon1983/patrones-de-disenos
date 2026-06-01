import { Given, When, Then } from '@cucumber/cucumber';
import * as assert from 'assert';
import { Order, OrderService, ExpressShipping, CreditCardProcessor, EmailNotificationService } from '../../src/problema1';
import { DocumentProcessor, PDFDocument } from '../../src/problema2';
import { Switch, SmartLight } from '../../src/problema3';

// Contexto para guardar los datos entre pasos
let order: Order;
let orderService: OrderService;
let p1Result: string;

let docProcessor: DocumentProcessor;
let pdfDoc: PDFDocument;
let p2Result: string;

let automationSwitch: Switch;
let p3Result: string;

// ---- PASOS PROBLEMA 1 (SRP y OCP) ----
Given('un pedido con ID {string} y un monto base de {int} dolares', function (id: string, amount: number) {
    order = { id, totalAmount: amount };
    orderService = new OrderService();
});

When('elijo el metodo de envio {string} y pago con {string}', function (shipping: string, payment: string) {
    // Inyeccion dinamica: pasamos las clases concretas que respetan la interfaz
    const calc = new ExpressShipping(); 
    const processor = new CreditCardProcessor();
    const notifier = new EmailNotificationService();
    p1Result = orderService.processOrder(order, calc, processor, notifier);
});

Then('el sistema procesa la orden cobrando un total de {int} dolares sin romper la estructura', function (expectedTotal: number) {
    assert.strictEqual(p1Result, `Procesado:$${expectedTotal}`);
});

// ---- PASOS PROBLEMA 2 (LSP y ISP) ----
Given('un sistema de procesamiento de documentos', function () {
    docProcessor = new DocumentProcessor();
});

When('el cliente envia un archivo {string} al procesador para su apertura', function (docType: string) {
    pdfDoc = new PDFDocument();
    p2Result = docProcessor.openDocument(pdfDoc);
});

Then('el documento se abre correctamente sin forzar metodos de edicion o guardado', function () {
    assert.strictEqual(p2Result, "Abriendo PDF protegido...");
});

// ---- PASOS PROBLEMA 3 (DIP) ----
Given('un interruptor conectado a un dispositivo {string}', function (deviceType: string) {
    const light = new SmartLight();
    automationSwitch = new Switch(light); // DIP: Inyectamos el dispositivo desde afuera
});

When('acciono el interruptor enviando la senal {string}', function (action: "on" | "off") {
    p3Result = automationSwitch.operate(action);
});

Then('el dispositivo se enciende informando ejecucion por protocolo inalambrico', function () {
    assert.strictEqual(p3Result, "SmartLight encendida vía protocolo inalámbrico.");
});