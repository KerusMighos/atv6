
# Projeto: Simulação de Ataques e Estratégias de Defesa em Arquiteturas IoT Multicamadas

## Integrantes

- Filipe Ribeiro
- Adriano Victor

## Vulnerabilidades simuladas

### Spoofing

O ataque de spoofing foi simulado através do container saj-fake-temperatura

Ele inicia e tenta enviar leituras ao gateway

Para impedir essa vulnerabilidade, foi implementado o algoritimo HMAC para assinar as mensagens enviadas dos sensores para o gateway

O gateway ao receber mensagens não assinados, gera um log dessas mensagens que pode ser acessado através da interface web

### Acesso não autorizado a api rest

Essa vulnerabilidade foi simulada através da propia interface web, que por padrão está deslogada

Para combater essa vulnerabilidade, foi implementado a autenticação JWT

## Monitoramento

Todas mensagem não assinadas recebidas pelo gateway são registrada em uma tabela de log no banco de dados


## Arquitetura Multicamadas
O projeto é dividido nos seguintes módulos:

- **sensorSimulado/**: Simula dispositivos sensores IoT, enviando dados via LoRaWAN/MQTT.
- **loraWanGateway/**: Gateway responsável por receber dados dos sensores e encaminhar ao broker MQTT.
- **mosquitto/**: Broker MQTT para comunicação entre dispositivos e backend.
- **cloud/**
	- **backend/**: API para processamento, autenticação (JWT), armazenamento e análise dos dados recebidos.
	- **frontend/**: Interface web para visualização das leituras, logs de segurança e autenticação de usuários.

## Estratégias de Defesa Implementadas
- Autenticação JWT no backend para proteger endpoints sensíveis.
- Assinatura de dados em trânsito via MQTT.
- Monitoramento e registro de logs de segurança.
- Simulação de ataques para validação das defesas (ex: tentativas de login inválidas, flood de mensagens MQTT).

## Como Executar
1. Instale o Docker e o Docker Compose.
2. Execute `docker-compose up` na raiz do projeto para subir todos os containers.
3. Acesse o frontend via navegador para visualizar leituras e logs.
4. Utilize scripts de simulação para realizar ataques e observar respostas do sistema.

## Estrutura dos Diretórios
- `sensorSimulado/`: Código do sensor simulado.
- `loraWanGateway/`: Código do gateway LoRaWAN.
- `mosquitto/`: Configuração do broker MQTT.
- `cloud/backend/`: API backend (Bun).
- `cloud/frontend/`: Interface web (Svelte).

