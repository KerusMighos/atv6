export type TipoSensor = "temperatura" | "umidade" | "pressao";

export interface LeituraSensor {

    uuid: string;

    nomeSensor: string;
    valor: number;
    tipoSensor: TipoSensor;
    timestampISO: string;

}

export interface LeituraGateway extends LeituraSensor {
    gatewayName: string;
}

export interface LogSegurancaGateway {

    uuid: string;

    gatewayName: string;

    timestampISO: string;

    leituraNaoAutenticada: LeituraSensor;

}

export type GatewayMessage = 
    | LeituraGateway & { kind: 'LeituraGateway' }
    | LogSegurancaGateway & { kind: 'LogSegurancaGateway' };