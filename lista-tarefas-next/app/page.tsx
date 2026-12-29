
import { buscarTarefas } from '@/data/tarefas'
import ListaTarefas from '@/components/ListaTarefas'

export default async function Home() {
  const tarefas = await buscarTarefas()

  return (
    <ListaTarefas tarefasIniciais={tarefas} />
  )
}
