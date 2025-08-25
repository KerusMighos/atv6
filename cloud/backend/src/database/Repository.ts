import type { LeituraGateway, LogSegurancaGateway } from '../sharedTypes';


import { database } from "./Database";

export interface Repository {

    insertLeitura(leitura: LeituraGateway): Promise<void>;
    insertLogSegurancaGateway(log: LogSegurancaGateway): Promise<void>;
    listLeituras(): Promise<LeituraGateway[]>;
    listLogsSeguranca(): Promise<LogSegurancaGateway[]>;

    userMatchs(username: string, password: string): Promise<boolean>;

}

export const repository: Repository = {
    
    async insertLeitura(leitura) {
    const { kind, ...data } = leitura as any;
    await database.insertInto('leituraSensor').values(data).execute();
    },

        
    async insertLogSegurancaGateway(log) {
        // leituraNaoAutenticada é um objeto, armazenar como JSON

        const { kind, ...data } = log as any;

        await database.insertInto('logSegurancaGateway').values({
            ...data,
            leituraNaoAutenticada: JSON.stringify(log.leituraNaoAutenticada)
        }).execute();
    },
    async listLeituras() {
        return await database.selectFrom('leituraSensor').selectAll().execute();
    },
    async listLogsSeguranca() {
        const rows = await database.selectFrom('logSegurancaGateway').selectAll().execute();
        // leituraNaoAutenticada vem como string, converter para objeto
        return rows.map(row => ({
            ...row,
            leituraNaoAutenticada: JSON.parse(row.leituraNaoAutenticada)
        }));
    },

    async userMatchs(username: string, password: string): Promise<boolean> {
        const user = await database.selectFrom('user')
            .select(['username', 'password'])
            .where('username', '=', username)
            .executeTakeFirst();
        return !!user && user.password === password;
    }

};
