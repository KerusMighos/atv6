import { startGateway } from './LoraWanGateway';
import { createMqttConn } from './MqttConn';
import type { GatewayMessage, LeituraGateway } from './sharedTypes';
import type { LoraWanListener } from './types';
import { env } from 'bun';
import { createHash, randomUUID } from 'crypto'

const GATEWAY_HMAC_SECRET = env.GATEWAY_HMAC_SECRET;
const GATEWAY_NAME = env.GATEWAY_NAME;

if (!GATEWAY_NAME) {
	throw new Error("GATEWAY_NAME is not defined");
}

const mqttConn = await createMqttConn({
	hostname: 'mosquitto'
});

const listener: LoraWanListener = (message) => {

	let gatewayMessage: GatewayMessage;

	if (message.signed) {


		gatewayMessage = {
			...message.leitura,
			kind: 'LeituraGateway',
			gatewayName: GATEWAY_NAME
		};

	} else {

		gatewayMessage = {
			uuid: randomUUID(),
			timestampISO: (new Date()).toISOString(),
			kind: 'LogSegurancaGateway',
			gatewayName: GATEWAY_NAME,
			leituraNaoAutenticada: message.leitura
		};

	}

	console.log(`Recebido Lora: ${message.leitura.uuid.slice(0, 8)}`
		, GATEWAY_HMAC_SECRET ? `--> ${message.signed ? 'Assinado' : 'Não Assinado'}` : '');

	console.log(`Enviando MQTT: ${gatewayMessage.uuid.slice(0, 8)}`
		, GATEWAY_HMAC_SECRET ? `--> ${gatewayMessage.kind}` : '');
	mqttConn.sendMessage(gatewayMessage);
};

startGateway({
	hmacSecret: GATEWAY_HMAC_SECRET
}, listener);

