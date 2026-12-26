import { getTarefas } from "../data/tarefas";
import { ListaDeTarefas } from "../components/ListaDeTarefas";

export default async function Home() {  
  const tarefas = await getTarefas()
  return (
    <main>
      <h1>Lista de Tarefas</h1>
      <ListaDeTarefas tarefasIniciais={tarefas}/>
    </main>
  )
  
}