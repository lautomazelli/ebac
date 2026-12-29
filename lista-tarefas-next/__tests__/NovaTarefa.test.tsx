
import { render, screen, fireEvent } from '@testing-library/react'
import NovaTarefa from '@/components/NovaTarefa'

describe('Componente NovaTarefa', () => {
  it('deve exibir o campo de texto e o botão', () => {
    render(<NovaTarefa adicionarTarefa={jest.fn()} />)

    expect(screen.getByLabelText('Nova tarefa')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Adicionar tarefa' })).toBeInTheDocument()
  })

  it('deve começar com o botão desabilitado', () => {
    render(<NovaTarefa adicionarTarefa={jest.fn()} />)

    expect(screen.getByRole('button', { name: 'Adicionar tarefa' })).toBeDisabled()
  })

  it('deve habilitar o botão quando o usuário digitar', () => {
    render(<NovaTarefa adicionarTarefa={jest.fn()} />)

    fireEvent.change(screen.getByLabelText('Nova tarefa'), {
      target: { value: 'Estudar React' },
    })

    expect(screen.getByRole('button', { name: 'Adicionar tarefa' })).toBeEnabled()
  })

  it('deve adicionar a tarefa e limpar o campo', () => {
    const adicionarTarefa = jest.fn()

    render(<NovaTarefa adicionarTarefa={adicionarTarefa} />)

    const campo = screen.getByLabelText('Nova tarefa')

    fireEvent.change(campo, {
      target: { value: '  Estudar React  ' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Adicionar tarefa' }))

    expect(adicionarTarefa).toHaveBeenCalledWith('Estudar React')
    expect(campo).toHaveValue('')
  })

  it('não deve permitir uma tarefa contendo apenas espaços', () => {
    render(<NovaTarefa adicionarTarefa={jest.fn()} />)

    fireEvent.change(screen.getByLabelText('Nova tarefa'), {
      target: { value: '   ' },
    })

    expect(screen.getByRole('button', { name: 'Adicionar tarefa' })).toBeDisabled()
  })
})
