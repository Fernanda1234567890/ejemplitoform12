import React, { useEffect, useState } from 'react'
import personasData from '../../servicios/personas'
import { useForm } from 'react-hook-form'
import estudiantesData from '../../servicios/estudiantes'


const Form2 = () => {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()


  const { obtenerTodos } = personasData()
  const { registrar } = estudiantesData()

  const [personas, setPersonas] = useState([])

  const init = async () => {
    const respuesta = await obtenerTodos()
    setPersonas(respuesta)
  }


  const enviar = (data) => {
    console.log(data)
    registrar(data)
  }

  console.log(errors)

  useEffect(() => {
    init()
  }, [])

  return (
    <form
      onSubmit={handleSubmit(enviar)}
      style={{ width: '400px', display: 'flex', flexDirection: 'column' }}
    >
      <input type="text" name='carrera' {...register("carrera")} />

      <br />

      <input type="text" name='ru' {...register("ru", {pattern: /^\d{5}$/, required: true})} />
      {errors.ru && <span style={{color: '#ff0000'}}>El RU no es valido</span>}
      <br />

      <select name="id_persona" id="id_persona" {...register("id_persona", { required: true })} >
        <option value="">Seleccione una opcion</option>
        {
          personas.map((persona) => (
            <option key={persona.id} value={persona.id}>{persona.nombres + ' ' + persona.apellidos}</option>
          ))
        }
      </select>
      {errors.id_persona && <span>Este campo es requerido</span>}
      <br />
      <button type="submit">
        Enviar
      </button>
    </form>
  )
}

export default Form2