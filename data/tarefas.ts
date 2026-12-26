export interface Tarefa  {
    id: string
    titulo: string
}

export const tarefasIniciais: Tarefa[] = [
    {
        id: "1",
        titulo: "Estudar Next.js"
    },

    {
        id: "2",
        titulo: "Praticar React"
    },

    {
        id: "3",
        titulo: "Programar"
    }
]

export async function getTarefas(): Promise<Tarefa[]> {
    return Promise.resolve([...tarefasIniciais])
}
