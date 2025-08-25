
import { createHmac } from "crypto";
import type { Conn, ConnConfig } from "./types";
import dgram from "dgram";


export const createLoRaWanConn = async (config: ConnConfig): Promise<Conn> => {
    const socket = dgram.createSocket('udp4');

    if (config.hmacSecret) {
        console.log("Conexão LoraWan criada com HMAC");
    } else {
        console.log("Conexão LoraWan criada sem HMAC");
    }
    
    return {
        sendMessage: (message: string) => {

            let assinatura: string | undefined;

            if (config.hmacSecret) {
                assinatura = createHmac('sha256', config.hmacSecret)
                    .update(message)
                    .digest('hex');
            }

            const payload = {
                message,
                assinatura
            };

            socket.send(Buffer.from(JSON.stringify(payload)), 5555, config.hostname, (error) => {
                if (error) {
                    console.error("Error sending message:", error);
                }
            });
        }
    };
};
