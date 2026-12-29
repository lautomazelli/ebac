
'use client'

import { useState, FormEvent } from 'react'

interface NovaTarefaProps {
  adicionarTarefa: (titulo: string) => void
}

export default function NovaTarefa({
  adicionarTarefa,
}: NovaTarefaProps) {
  const [titulo, setTitulo] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const tituloFormatado = titulo.trim()

    if (!tituloFormatado) {
      return
    }

    adicionarTarefa(tituloFormatado)
    setTitulo('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="titulo">Nova tarefa</label>

      <input
        id="titulo"
        type="text"
        value={titulo}
        onChange={(event) => setTitulo(event.target.value)}
        placeholder="Digite uma tarefa..."
      />

      <button type="submit" disabled={!titulo.trim()}>
        Adicionar tarefa
      </button>
    </form>
  )
}
