Feature: Validacion de Patrones de Diseno mediante Pruebas Automatizadas BDD

  Scenario: Problema 1 - Procesar orden con Envio Express y tarjeta de credito
    Given un pedido con ID "ORD-100" y un monto base de 100 dolares
    When elijo el metodo de envio "Express" y pago con "Tarjeta de Credito"
    Then el sistema procesa la orden cobrando un total de 125 dolares sin romper la estructura

  Scenario: Problema 2 - Intentar modificar un documento PDF Protegido
    Given un sistema de procesamiento de documentos
    When el cliente envia un archivo "PDF Protegido" al procesador para su apertura
    Then el documento se abre correctamente sin forzar metodos de edicion o guardado

  Scenario: Problema 3 - Operar un Switch con un dispositivo SmartLight
    Given un interruptor conectado a un dispositivo "SmartLight"
    When acciono el interruptor enviando la senal "on"
    Then el dispositivo se enciende informando ejecucion por protocolo inalambrico