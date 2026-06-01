export interface ISwitchableDevice {
    turnOn(): string;
    turnOff(): string;
}

export class TraditionalBulb implements ISwitchableDevice {
    turnOn(): string { return "Bombilla tradicional encendida... consumiendo mucha energía."; }
    turnOff(): string { return "Bombilla tradicional apagada."; }
}

export class SmartLight implements ISwitchableDevice {
    turnOn(): string { return "SmartLight encendida vía protocolo inalámbrico."; }
    turnOff(): string { return "SmartLight apagada."; }
}

export class Switch {
    private device: ISwitchableDevice;

    constructor(device: ISwitchableDevice) {
        this.device = device;
    }

    operate(action: "on" | "off"): string {
        if (action === "on") {
            return this.device.turnOn();
        } else {
            return this.device.turnOff();
        }
    }
}