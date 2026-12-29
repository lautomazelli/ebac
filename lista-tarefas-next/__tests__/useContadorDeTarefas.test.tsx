
import { renderHook } from '@testing-library/react'
import useContadorDeTarefas from '@/hooks/useContadorDeTarefas'
import type { Tarefa } from '@/data/tarefas'

describe('Hook useContadorDeTarefas', () => {
  it('deve retornar a quantidade correta de tarefas', () => {
    const tarefas: Tarefa[] = [
      { id: 1, titulo: 'Estudar React', concluida: false },
      { id: 2, titulo: 'Estudar TypeScript', concluida: false },
      { id: 3, titulo: 'Fazer exercícios', concluida: true },
    ]

    const { result } = renderHook(() =>
      useContadorDeTarefas(tarefas)
    )

    expect(result.current).toBe(3)
  })

  it('deve retornar zero quando não houver tarefas', () => {
    const { result } = renderHook(() =>
      useContadorDeTarefas([])
    )

    expect(result.current).toBe(0)
  })
})
