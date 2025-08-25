import type { TipoSensor } from "./sharedTypes";



export interface Conn {

    sendMessage(message: string): void;

}

export interface ConnConfig {

    hostname: string;
    hmacSecret?: string;

}

export interface SensorConfig {
    nomeSensor: string;
    tipoSensor: TipoSensor;

    min: number;
    max: number;
    variacao: number;
}


