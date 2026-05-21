import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroMetas() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [progresso, setProgresso] = useState('')
    const [prazo, setPrazo] = useState('')
    const [categoria, setCategoria] = useState('')
    const [status, setStatus] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarMetaPorId()
        }
    }, [id])

    async function buscarMetaPorId() {
        const response = await axios.get(
            `http://localhost:8080/meta/${id}`
        )

        setNome(response.data.nome)
        setDescricao(response.data.descricao)
        setProgresso(response.data.progresso)
        setPrazo(response.data.prazo)
        setCategoria(response.data.categoria)
        setStatus(response.data.status)
    }

    async function salvarMeta() {

        const meta = {
            nome,
            descricao,
            progresso,
            prazo,
            categoria,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/metas/${id}`,
                meta
            )

            alert('Meta atualizada com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/metas/cadastrar',
                meta
            )

            alert('Meta cadastrada com sucesso!')
        }

        navigate('/meta/consulta')
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Meta' : 'Cadastro de Meta'}
                        </h1>

                        <p>
                            Preencha os dados da meta abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/meta/consulta')}
                    >
                        Consultar metas
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Nova meta'}
                    </h2>

                    <div className="alunos-formulario">

                        <input
                            type="text"
                            placeholder="Nome da meta"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Descrição"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <select
                            value={progresso}
                            onChange={(e) => setProgresso(e.target.value)}
                        >
                            <option value="0">0%</option>
                            <option value="25">25%</option>
                            <option value="50">50%</option>
                            <option value="75">75%</option>
                            <option value="100">100%</option>
                        </select>

                        <input
                            type="date"
                            placeholder="Prazo"
                            value={prazo}
                            onChange={(e) => setPrazo(e.target.value)}
                        />

                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        >
                            <option value="Estudo">Estudo</option>
                            <option value="Trabalho">Trabalho</option>
                            <option value="Pessoal">Pessoal</option>
                            <option value="Saúde">Saúde</option>
                            <option value="Financeira">Financeira</option>
                        </select>

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Ativo">Ativo</option>
                            <option value="Concluido">Concluído</option>
                        </select>

                        <button
                            className="alunos-botao-salvar"
                            onClick={salvarMeta}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar meta'}
                        </button>

                        <button
                            className="alunos-botao-cancelar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar ao painel
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default CadastroMetas