
import { Tarefa } from '@/data/tarefas'

export default function useContadorDeTarefas(tarefas: Tarefa[]): number {
  return tarefas.length
}
