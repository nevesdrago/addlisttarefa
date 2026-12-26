"use client"
import { useState, type FormEvent } from "react"

interface NovaTarefaProps {
    onAdicionar: (titulo: string) => void
}

export function NovaTarefa({ onAdicionar }: NovaTarefaProps) {
    const [titulo, setTitulo] = useState("")
    const [erro, setErro] = useState("")

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        
        const tituloLimpo = titulo.trim()

        if (!tituloLimpo){
            setErro("Digite um título para a tarefa.")
            return
        }

        onAdicionar(tituloLimpo)
        setTitulo("")
        setErro("")
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="nova-tarefa">Nova tarefa</label>
            <input
            id="nova-tarefa"
            type="text"
            value={titulo}
            onChange={(event) => {
                setTitulo(event.target.value)
                if (erro) setErro("")
            }} 
            placeholder="Ex: Estudar testes unitários"
            />
            <button type="submit">Adicionar</button>
            {erro && <p role="alert">{erro}</p>}
        </form>
    )
}