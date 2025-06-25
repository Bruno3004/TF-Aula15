import createJob from '../../Core/QueueCore/createJob.js';
import HELPERS from '../../bootstrap/helpers.js';

export default createJob({
    name: "DoTaskJob",
    handle: async (payload) => {
        console.log('Payload recebido:', payload);
        const { name } = payload;
        console.log(`Processando tarefa para: ${name}`);
        await HELPERS.timerBySecond(10);
        console.log(`Tarefa concluída para: ${name}`);
    }
});

/**
 * Para executar o worker que processará os jobs da fila do-task-queue com 3 jobs simultâneos:
 * 
 * node worker --queue=do-task-queue --concurrency=3
 * 
 * Isso iniciará um worker que escuta a fila "do-task-queue" e pode processar
 * até 3 jobs simultaneamente.
 */