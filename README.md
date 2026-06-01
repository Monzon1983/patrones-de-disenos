Análisis de los Problemas y Cómo los Solucionamos
1. El Sistema de Envíos Todopoderoso (SRP y OCP)
Nuestra conclusión sobre el problema: La clase OrderService hace absolutamente de todo. Calcula el envío, cobra y manda el mail. Es una Clase Dios. Si el día de mañana cambia el precio del envío o la forma de cobro, hay que modificar esta misma clase, lo cual es un peligro (violación de SRP). Además, usa un montón de if / else con palabras fijas como standard o paypal. Si queremos agregar un nuevo método, como Envío con Drones, estamos obligados a meter otro else if. Eso rompe el principio de que el código debe estar cerrado a modificaciones pero abierto a extensiones (OCP).

Nuestra solución: Le quitamos los superpoderes a OrderService. Creamos tres interfaces (contratos) separadas: una para envíos, otra para pagos y otra para notificaciones. Después hicimos clases independientes para cada caso (StandardShipping, PayPalProcessor, etc.). Ahora, OrderService es universal y solo coordina: recibe las piezas ya listas desde afuera y las ejecuta. Si agregamos Drones, creamos una clase nueva sin tocar el código viejo.

2. El Procesador de Documentos Rebelde (LSP y ISP)
Nuestra conclusión sobre el problema: El error acá fue crear una interfaz única (DocumentHandler) asumiendo que todos los archivos del sistema se pueden abrir, editar y guardar. Cuando quisieron crear el PDFDocument (que es de solo lectura), como la interfaz lo obligaba a tener edit() y save(), no quedó otra que meter un throw new Error(). Esto es una trampa: el programa le promete al usuario que puede editar cualquier documento, pero si le pasás un PDF, explota en tiempo de ejecución. Esto viola la Segregación de Interfaces (ISP) y el Principio de Liskov (LSP), porque las subclases no deberían romper el programa.

Nuestra solución: Decidimos dividir esa interfaz gigante en dos más chicas y específicas: una que solo sirve para abrir (IOpenableDocument) y otra para editar y guardar (IEditableDocument). El Word implementa las dos porque puede hacer todo, pero el PDF solo implementa la de abrir. De esta forma, el procesador que edita archivos ahora te exige sí o sí un documento que sea editable. Si intentás pasarle un PDF, el compilador de TypeScript te frena antes de que el programa corra, haciendo que el sistema sea seguro.

3. El Interruptor Rígido (DIP)
Nuestra conclusión sobre el problema: Este caso es el ejemplo típico de código acoplado. La clase Switch (el interruptor) tiene metido un new TraditionalBulb() adentro de su propio constructor. Esto significa que el interruptor nace y muere pegado a esa bombilla vieja. Si el día de mañana compramos una luz inteligente (SmartLight) o un ventilador, este interruptor no nos sirve para nada; dependemos del hardware de bajo nivel (violación de DIP).

Nuestra solución: Lo que hicimos fue crear un enchufe universal, que es la interfaz ISwitchableDevice con los métodos básicos de encender y apagar. Le prohibimos al interruptor crear la bombilla adentro. Ahora, el dispositivo se lo pasamos desde afuera cuando creamos el interruptor (Inyección de Dependencias). Gracias a esto, el interruptor se volvió universal: le podés conectar la bombilla vieja, la luz inteligente o lo que venga en el futuro, siempre y cuando respete el enchufe.

Cómo Probamos Esto con Cucumber
Para demostrar que nuestra lógica funciona y que los cambios hicieron que el sistema sea robusto, armamos pruebas automatizadas con Cucumber.

Escribimos los escenarios en un lenguaje común y corriente (Gherkin) para simular el comportamiento real del sistema. El motor de Cucumber se encarga de pasar los datos, inyectar las dependencias limpias que creamos y verificar que todo responda exactamente como el negocio lo pide, sin romper la estructura del programa.

Pasos para correr el proyecto:

Instalar las dependencias con: npm install

Ejecutar la suite de pruebas automatizadas con: npm test