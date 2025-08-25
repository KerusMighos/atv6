import { connect } from "mqtt";
import type { GatewayMessage } from "./sharedTypes";

interface Conn {
    sendMessage(message: GatewayMessage): void;
}

interface ConnConfig {
    hostname: string;
}


export const createMqttConn = async (config: ConnConfig): Promise<Conn> => {

    const client = connect(`mqtt://${config.hostname}:1883`);

    return {
        sendMessage: (message: GatewayMessage) => {
            client.publish("leitura", JSON.stringify(message));
        }
    };
}
