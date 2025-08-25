import type { LeituraSensor } from "./sharedTypes";


export interface SignedLeituraSensor {
    signed: boolean;
    leitura: LeituraSensor
}



export type LoraWanListener = (leitura: SignedLeituraSensor) => void;

export interface GatewayConfig {
    hmacSecret?: string;
}
