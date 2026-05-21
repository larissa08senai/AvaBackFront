import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroCursos() {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [instituicao, setInstituicao] = useState('')
    const [cargaHora, setCargaHora] = useState('')
    const [status, setStatus] = useState('')
    const [are, setAre] = useState('')
    const [nivel, setNivel] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarCursoPorId()
        }
    }, [id])

    async function buscarCursoPorId() {
        const response = await axios.get(
            `http://localhost:8080/curso/${id}`
        )

        setNome(response.data.nome)
        setInstituicao(response.data.instituicao)
        setCargaHora(response.data.cargaHora)
        setStatus(response.data.status)
        setAre(response.data.area)
        setNivel(response.data.nivel)
    }

    async function salvarCurso() {

        const curso = {
            nome,
            instituicao,
            cargaHora: Number(cargaHora),
            status,
            are,
            nivel
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/curso/${id}`,
                curso
            )

            alert('Curso atualizado com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/curso/cadastrar',
                curso
            )

            alert('Curso cadastrado com sucesso!')
        }

        navigate('/curso/consulta')
    }

    return (
        <div className="alunos-pagina">

            <div className="alunos-container">

                <div className="alunos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Curso' : 'Cadastro de Curso'}
                        </h1>

                        <p>
                            Preencha os dados do curso abaixo
                        </p>
                    </div>

                    <button
                        className="alunos-botao-voltar"
                        onClick={() => navigate('/curso/consulta')}
                    >
                        Consultar cursos
                    </button>

                </div>

                <div className="alunos-form-card alunos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo curso'}
                    </h2>

                    <div className="alunos-formulario">

                        <input
                            type="text"
                            placeholder="Nome do curso"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Instituição"
                            value={instituicao}
                            onChange={(e) => setInstituicao(e.target.value)}
                        />

                        

                        <input
                            type="time"
                            placeholder="Carga horária"
                            value={cargaHora}
                            onChange={(e) => setCargaHora(e.target.value)}
                        />

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Ativo">Ativo</option>
                            <option value="Inativo">Inativo</option>
                        </select>

                        <select
                            value={are}
                            onChange={(e) => setAre(e.target.value)}
                        >
                            <option value="Programação">Programação</option>
                            <option value="Design">Design</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Negócios">Negócios</option>
                            <option value="Redes">Redes</option>
                            <option value="Banco de dados">Banco de dados</option>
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
                            onClick={salvarCurso}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar curso'}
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

export default CadastroCursos