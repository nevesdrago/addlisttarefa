import { render, renderHook } from "@testing-library/react";
import { useContadorDeTarefas } from "../hooks/useContadorDeTarefas";
import { Tarefa } from "../data/tarefas";

describe("useContadorDeTarefas", () => {
    it("deve retornar 0 quando a lista de tarefas estiver vazia", () => {
        const { result } = renderHook(() => useContadorDeTarefas(([])))

        expect(result.current).toBe(0)
    })

    it("deve retornar a quantidade correta de tarefas", () => {
        const tarefas: Tarefa[] = [
            { id: "1", titulo: "Estudar Next.js" },
            { id: "2", titulo: "Escrever testes unitários" },
            { id: "3", titulo: "Subir no GitHub" },
        ]

        const { result } = renderHook(() => useContadorDeTarefas(tarefas))

        expect(result.current). toBe(3)
    })

    it("deve atualizar o contador quando a lista de tarefas mudar", () => {
        const listaInicial: Tarefa[] = [{ id: "1", titulo: "Tarefa inicial"}]
        const listaAtualizada: Tarefa[] = [
            ...listaInicial,
            { id: "2", titulo: "Nova tarefa"},
        ]

        const { result, rerender } = renderHook(
            ({ tarefas }: { tarefas: Tarefa[] }) => useContadorDeTarefas(tarefas),
            { initialProps: { tarefas: listaInicial } }
        )

        expect(result.current).toBe(1)

        rerender({ tarefas: listaAtualizada })

        expect(result.current).toBe(2)
    })
})