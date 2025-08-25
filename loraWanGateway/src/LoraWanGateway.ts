import dgram from 'dgram';
import type { GatewayConfig, LoraWanListener } from './types';
import { createHmac } from 'crypto';
import type { LeituraSensor } from './sharedTypes';



export const startGateway = (config: GatewayConfig, listener: LoraWanListener) => {

    const server = dgram.createSocket('udp4');

    server.on('message', (payload, rinfo) => {

        const message: {
            message: string,
            assinatura?: string
        } = JSON.parse(payload.toString());

        let signed: boolean = true;

        if (config.hmacSecret) {
            // Verifica a assinatura HMAC

            const assinatura_calculada = createHmac('sha256', config.hmacSecret)
                .update(message.message)
                .digest('hex');

            if (assinatura_calculada !== message.assinatura) {
                signed = false;
            }

        }

        const leitura: LeituraSensor = JSON.parse(message.message);

        listener({ signed, leitura: leitura });
    });

    server.on('listening', () => {
    
        if (config.hmacSecret) {
            console.log("Gateway LoraWan iniciado com HMAC");
        } else {
            console.log("Gateway LoraWan iniciado sem HMAC");
        }

    });

    server.bind(5555);

}










