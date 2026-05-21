import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroConquistas() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [dataCon, setDataCon] = useState('')
    const [categoria, setCategoria] = useState('')
    const [pontuacao, setPontuacao] = useState('')
    const [nivel, setNivel] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarConquistaPorId()
        }
    }, [id])

    async function buscarConquistaPorId() {
        const response = await axios.get(
            `http://localhost:8080/conquista/${id}`
        )

        setNome(response.data.nome)
        setDescricao(response.data.descricao)
        setDataCon(response.data.dataCon)
        setCategoria(response.data.categoria)
        setPontuacao(response.data.pontuacao)
        setNivel(response.data.nivel)

    }

    async function salvarConquista() {

        const conquista = {
            nome,
            descricao,
            dataCon,
            categoria,
            pontuacao: Number(pontuacao),
            nivel
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/conquista/${id}`,
                conquista
            )

            alert('Conquista atualizada com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/conquista/cadastrar',
                conquista
            )

            alert('Conquista cadastrada com sucesso!')
        }

        navigate('/conquista/consulta')
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Conquista' : 'Cadastro de Conquista'}
                        </h1>

                        <p>
                            Preencha os dados da conquista abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/conquista/consulta')}
                    >
                        Consultar conquistas
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Nova conquista'}
                    </h2>

                    <div className="alunos-formulario">

                        <input
                            type="text"
                            placeholder="Nome da conquista"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Descrição"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                        />

                        <input
                            type="date"
                            placeholder="Data da conquista"
                            value={dataCon}
                            onChange={(e) => setDataCon(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Pontuação"
                            value={pontuacao}
                            onChange={(e) => setPontuacao(e.target.value)}
                        />

                        

                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                        >
                            <option value="Acadêmica">Acadêmica</option>
                            <option value="Espotiva">Espotiva</option>
                            <option value="Profissional">Profissional</option>
                            <option value="Pessoal">Pessoal</option>
                        </select>
                        

                        <select
                            value={nivel}
                            onChange={(e) => setNivel(e.target.value)}
                        >
                            <option value="Iniciante">Iniciante</option>
                            <option value="Intermediário">Intermediário</option>
                            <option value="Avançado">Avançado</option>
                        </select>

                        <button
                            className="alunos-botao-salvar"
                            onClick={salvarConquista}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar conquista'}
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

export default CadastroConquistas