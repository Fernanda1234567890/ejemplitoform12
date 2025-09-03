import React, { useEffect, useState } from 'react'
import personasData from '../../servicios/personas'
import estudiantesData from '../../servicios/estudiantes'

const Form1 = () => {
    const { obtenerTodos } = personasData()
    const { registrar } = estudiantesData()


    const [formulario, setFormulario] = useState({
        carrera: '',
        ru: '',
        id_persona: '',
    })

    const [personas, setPersonas] = useState([])

    const cambioDeValor = (e) => {
        setFormulario({
            ...formulario,
            [e.target.name]: e.target.value
        })
    }

    const enviar = (e) => {
        e.preventDefault()
        registrar(formulario)
    }

    const init = async () => {
        const respuesta = await obtenerTodos()
        setPersonas(respuesta)
    }

    useEffect(() => {
        init()
    }, [])

    return (
        <form
            onSubmit={enviar}
            style={{ width: '400px', display: 'flex', flexDirection: 'column' }}
        >
            <input type="text" name='carrera' onChange={cambioDeValor} />
            <br />
            <input type="text" name='ru' onChange={cambioDeValor} />
            <br />

            <select required name="id_persona" id="id_persona" onChange={cambioDeValor} >
                <option value="">Seleccione una opcion</option>
                {
                    personas.map((persona) => (
                        <option key={persona.id} value={persona.id}>{persona.nombres + ' ' + persona.apellidos}</option>
                    ))
                }
            </select>
            <br />
            <button type="submit">
                Enviar
            </button>
        </form>
    )
}

export default Form1