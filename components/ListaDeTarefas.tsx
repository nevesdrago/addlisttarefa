"use client"
import { useState, type FormEvent } from "react"
import { tarefasIniciais, type Tarefa } from "data/tarefas"
import { useContadorDeTarefas } from "hooks/useContadorDeTarefas"
import { NovaTarefa } from "./NovaTarefa"

interface ListaDeTarefasProps {
    tarefasIniciais: Tarefa[]
}

export function ListaDeTarefas({ tarefasIniciais }: ListaDeTarefasProps) {
    const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais)
    const totalDeTarefas = useContadorDeTarefas(tarefas)


    function handleAdicionarTarefa(titulo: string) {
        const id =
            typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            :`${Date.now()}-${Math.random()}`
        const novaTarefa: Tarefa = { id, titulo }
        setTarefas((atuais) => [...atuais, novaTarefa])
    }

    return (
        <section>
            <NovaTarefa onAdicionar={handleAdicionarTarefa}></NovaTarefa>

            <p>Total de tarefas: {totalDeTarefas}</p>

            {tarefas.length === 0 ? (
                <p>Nenhuma tarefa cadastrada.</p>
            ) : (
                <ul>
                  {tarefas.map((tarefa) => (
                    <li key={tarefa.id}>{tarefa.titulo}</li>
                  ))}
                </ul>
            )}
        </section>
    )
}
