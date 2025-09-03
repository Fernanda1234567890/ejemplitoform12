import axios from "axios"

const personasData = () => {

    const obtenerTodos = async ()=>{
        try {
            const respuesta = await axios({
                method: 'get',
                url: 'http://localhost:3000/api/persona'
            })

            return respuesta.data
        } catch (error) {
            console.log('__>',error)
        }
    }

    return {
        obtenerTodos
    }
}

export default personasData