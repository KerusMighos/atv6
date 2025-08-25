import { repository } from "./database/Repository";
import { createMqttListener, type MqttListener } from "./MqttListener";
import { server } from "./elysia/server";

const mqttListener: MqttListener = (message) => {
    console.log(`Recebido MQTT: ${message.uuid.slice(0,8)} --> ${message.kind}`);

    if(message.kind === 'LeituraGateway') {
        repository.insertLeitura(message);
    } else if(message.kind === 'LogSegurancaGateway') {
        repository.insertLogSegurancaGateway(message);
    }

};

createMqttListener({ hostname: 'mosquitto' }, mqttListener);

server.listen(3000, () => {
    console.log("Servidor Elysia rodando na porta 3000");
});