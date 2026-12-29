
import { render, screen, fireEvent } from '@testing-library/react'
import ListaTarefas from '@/components/ListaTarefas'
import type { Tarefa } from '@/data/tarefas'

const tarefasTeste: Tarefa[] = [
  {
    id: 1,
    titulo: 'Estudar React',
    concluida: false,
  },
  {
    id: 2,
    titulo: 'Estudar TypeScript',
    concluida: true,
  },
]

describe('Componente ListaTarefas', () => {
  it('deve marcar uma tarefa como concluída', () => {
    render(<ListaTarefas tarefasIniciais={tarefasTeste} />)

    const checkbox = screen.getByRole('checkbox', {
      name: 'Marcar Estudar React como concluída',
    })

    fireEvent.click(checkbox)

    expect(
      screen.getByRole('checkbox', {
        name: 'Marcar Estudar React como pendente',
      })
    ).toBeChecked()
  })

  it('deve excluir uma tarefa da lista', () => {
    render(<ListaTarefas tarefasIniciais={tarefasTeste} />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Excluir Estudar React',
      })
    )

    expect(screen.queryByText('Estudar React')).not.toBeInTheDocument()
    expect(screen.getByText('Estudar TypeScript')).toBeInTheDocument()
  })

  it('deve mostrar mensagem quando a lista ficar vazia', () => {
    render(
      <ListaTarefas
        tarefasIniciais={[
          {
            id: 1,
            titulo: 'Minha única tarefa',
            concluida: false,
          },
        ]}
      />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Excluir Minha única tarefa',
      })
    )

    expect(
      screen.getByText('Tudo tranquilo por aqui!')
    ).toBeInTheDocument()
  })
})
