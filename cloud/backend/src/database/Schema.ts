import type { ColumnType } from "kysely";
import type { LeituraGateway, LogSegurancaGateway } from "../sharedTypes";


export interface User {

    id: ColumnType<string, string, never>;

    username: string;

    password: string;
}


export interface DatabaseSchema {
    leituraSensor: LeituraGateway;

    logSegurancaGateway: Omit<LogSegurancaGateway, 'leituraNaoAutenticada'> & { leituraNaoAutenticada: string };

    user: User;
}