import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroHobbies() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [categoria, setCategoria] = useState('')
    const [plataforma, setPlataforma] = useState('')
    const [tempoSem, setTempoSem] = useState('')
    const [nivelHab, setNivelHab] = useState('')
    const [status, setStatus] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarHobbyPorId()
        }
    }, [id])

    async function buscarHobbyPorId() {
        const response = await axios.get(
            `http://localhost:8080/hobby/${id}`
        )

        setNome(response.data.nome)
        setCategoria(response.data.categoria)
        setPlataforma(response.data.plataforma)
        setTempoSem(response.data.tempoSem)
        setNivelHab(response.data.nivelHab)
        setStatus(response.data.status)
    }

    async function salvarHobby() {

        const hobby = {
            nome,
            categoria,
            plataforma,
            tempoSem,
            nivelHab,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/hobby/${id}`,
                hobby
            )

            alert('Hobby atualizado com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/hobby/cadastrar',
                hobby
            )

            alert('Hobby cadastrado com sucesso!')
        }

        navigate('/hobby/consulta')
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Hobby' : 'Cadastro de Hobby'}
                        </h1>

                        <p>
                            Preencha os dados do hobby abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/hobby/consulta')}
                    >
                        Consultar hobbies
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo hobby'}
                    </h2>

                    <div className="alunos-formulario">

                        <input
                            type="text"
                            placeholder="Nome do hobby"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        >
                            <option value="Game">Game</option>
                            <option value="Esporte">Esporte</option>
                            <option value="Música">Música</option>
                            <option value="Artes">Artes</option>
                            <option value="Leitura">Leitura</option>
                            <option value="Culinária">Culinária</option>
                        </select>

                        

                        <input
                            type="text"
                            placeholder="Plataforma"
                            value={plataforma}
                            onChange={(e) => setPlataforma(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Tempo semana"
                            value={tempoSem}
                            onChange={(e) => setTempoSem(e.target.value)}
                        />

                        <select
                            value={nivelHab}
                            onChange={(e) => setNivelHab(e.target.value)}
                        >
                            <option value="Iniciante">Iniciante</option>
                            <option value="Intermediário">Intermediário</option>
                            <option value="Avançado">Avançado</option>
                        </select>
                        

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Ativo">Ativo</option>
                            <option value="Concluido">Pausada</option>
                        </select>

                        <button
                            className="alunos-botao-salvar"
                            onClick={salvarHobby}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar hobby'}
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

export default CadastroHobbies