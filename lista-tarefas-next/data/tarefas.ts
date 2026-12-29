export interface Tarefa {
  id: number
  titulo: string
  concluida: boolean
}

const tarefasIniciais: Tarefa[] = [
  {
    id: 1,
    titulo: 'Estudar TypeScript',
    concluida: false,
  },
  {
    id: 2,
    titulo: 'Fazer exercícios de React',
    concluida: false,
  },
  {
    id: 3,
    titulo: 'Revisar conteúdo da EBAC',
    concluida: true,
  },
]

export async function buscarTarefas(): Promise<Tarefa[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tarefasIniciais)
    }, 300)
  })
}