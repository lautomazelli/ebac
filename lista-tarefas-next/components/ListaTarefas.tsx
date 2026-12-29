
'use client'

import { useState } from 'react'
import type { Tarefa } from '@/data/tarefas'
import NovaTarefa from './NovaTarefa'
import useContadorDeTarefas from '@/hooks/useContadorDeTarefas'

interface ListaTarefasProps {
  tarefasIniciais: Tarefa[]
}

export default function ListaTarefas({
  tarefasIniciais,
}: ListaTarefasProps) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais)

  const quantidadeTarefas = useContadorDeTarefas(tarefas)

  const tarefasPendentes = tarefas.filter(
    (tarefa) => !tarefa.concluida
  ).length

  function adicionarTarefa(titulo: string) {
    const novaTarefa: Tarefa = {
      id: Date.now(),
      titulo,
      concluida: false,
    }

    setTarefas((tarefasAtuais) => [...tarefasAtuais, novaTarefa])
  }

  function alternarConclusao(id: number) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa
      )
    )
  }

  function excluirTarefa(id: number) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.filter((tarefa) => tarefa.id !== id)
    )
  }

  return (
    <main>
      <div className="cabecalho">
        <span className="etiqueta">✿ MEU CANTINHO ORGANIZADO</span>

        <h1>Minha lista de tarefas</h1>

        <p className="mensagem">
          Um passo de cada vez. Você consegue! ✨
        </p>
      </div>

      <div className="resumo">
        <div className="resumo-card total">
          <span className="resumo-icone">📝</span>
          <div>
            <strong>{quantidadeTarefas}</strong>
            <span>tarefas no total</span>
          </div>
        </div>

        <div className="resumo-card pendentes">
          <span className="resumo-icone">🌷</span>
          <div>
            <strong>{tarefasPendentes}</strong>
            <span>para fazer</span>
          </div>
        </div>
      </div>

      <NovaTarefa adicionarTarefa={adicionarTarefa} />

      <section className="secao-tarefas">
        <div className="titulo-lista">
          <h2>Minha organização</h2>
          <span>{tarefas.length} itens</span>
        </div>

        {tarefas.length === 0 ? (
          <div className="lista-vazia">
            <span>🌼</span>
            <h3>Tudo tranquilo por aqui!</h3>
            <p>Que tal adicionar sua primeira tarefa?</p>
          </div>
        ) : (
          <ul>
            {tarefas.map((tarefa) => (
              <li
                key={tarefa.id}
                className={tarefa.concluida ? 'tarefa concluida' : 'tarefa'}
              >
                <label className="tarefa-conteudo">
                  <input
                    type="checkbox"
                    checked={tarefa.concluida}
                    onChange={() => alternarConclusao(tarefa.id)}
                    aria-label={`Marcar ${tarefa.titulo} como ${
                      tarefa.concluida ? 'pendente' : 'concluída'
                    }`}
                  />

                  <span className="check-visual" aria-hidden="true">
                    {tarefa.concluida ? '✓' : ''}
                  </span>

                  <span className="tarefa-titulo">
                    {tarefa.titulo}
                  </span>
                </label>

                <button
                  type="button"
                  className="botao-excluir"
                  onClick={() => excluirTarefa(tarefa.id)}
                  aria-label={`Excluir ${tarefa.titulo}`}
                  title="Excluir tarefa"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="rodape">
        Feito com carinho e um pouquinho de organização ♡
      </footer>
    </main>
  )
}
