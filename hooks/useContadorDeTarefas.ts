import type { Tarefa } from "data/tarefas";

export function useContadorDeTarefas(tarefas: Tarefa[]): number {
    return tarefas.length
    
}