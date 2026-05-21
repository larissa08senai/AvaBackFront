import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './Alunos.css'

function ConsultaMetas() {

    const navigate = useNavigate()

    const [meta, setMeta] = useState<any[]>([])

    useEffect(() => {
        buscarMetas()
    }, [])

    async function buscarMetas() {
        const response = await axios.get(
            'http://localhost:8080/metas'
        )

        setMeta(response.data)
    }

    async function excluirMeta(id: number) {

        const confirmar = confirm('Deseja realmente excluir esta tarefa?')

        if (confirmar) {
            await axios.delete(
                `http://localhost:8080/metas/${id}`
            )

            alert('Meta excluída com sucesso!')

            buscarMetas()
        }
    }

    function editarMeta(id: number) {
        navigate(`/meta/editar/${id}`)
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>Consulta de Metas</h1>

                        <p>
                            Visualize, edite ou exclua as metas cadastradas
                        </p>
                    </div>

                    <div className="alunos-topo-botoes">

                        <button
                            className="alunos-botao-novo"
                            onClick={() => navigate('/meta/cadastro')}
                        >
                            Nova meta
                        </button>

                        <button
                            className="alunos-botao-voltar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar
                        </button>

                    </div>

                </div>

                <div className="alunos-lista-card">

                    <div className="alunos-lista-topo">

                        <div>
                            <h2>Metas</h2>

                            <p>
                                Total de metas: {meta.length}
                            </p>
                        </div>

                    </div>

                    <div className="alunos-tabela-container">

                        <table className="alunos-tabela">

                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Descrição</th>
                                    <th>Categoria</th>
                                    <th>Prazo</th>
                                    <th>Progresso</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>

                                {
                                    meta.map((meta) => (

                                        <tr key={meta.id}>

                                            <td>{meta.nome}</td>
                                            <td>{meta.descricao}</td>
                                            <td>{meta.categoria}</td>
                                            <td>{meta.prazo}</td>
                                            <td>{meta.progresso}</td>

                                            <td>
                                                <span className="alunos-status">
                                                    {meta.status}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="alunos-acoes">

                                                    <button
                                                        className="alunos-botao-editar"
                                                        onClick={() => editarMeta(meta.id)}
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        className="alunos-botao-excluir"
                                                        onClick={() => excluirMeta(meta.id)}
                                                    >
                                                        Excluir
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))
                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default ConsultaMetas