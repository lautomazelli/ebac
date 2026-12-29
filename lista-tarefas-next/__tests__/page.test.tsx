
import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

describe('Página principal', () => {
  it('deve renderizar as tarefas iniciais', async () => {
    const pagina = await Home()
    render(pagina)

    expect(
      screen.getByRole('heading', {
        name: 'Minha lista de tarefas',
      })
    ).toBeInTheDocument()

    expect(screen.getByText('Estudar TypeScript')).toBeInTheDocument()
    expect(screen.getByText('Fazer exercícios de React')).toBeInTheDocument()
    expect(screen.getByText('Revisar conteúdo da EBAC')).toBeInTheDocument()
  })

  it('deve exibir os contadores iniciais', async () => {
    const pagina = await Home()
    render(pagina)

    expect(screen.getByText('tarefas no total').parentElement)
      .toHaveTextContent('3')

    expect(screen.getByText('para fazer').parentElement)
      .toHaveTextContent('2')
  })
})
