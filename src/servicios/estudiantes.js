import axios from "axios"

const estudiantesData = () => {

    const registrar = async (formulario) => {
        try {
            const respuesta = await axios({
                method: 'post',
                url: 'http://localhost:3000/api/estudiante',
                data: formulario
            })
            console.log(respuesta.status)
            if(respuesta.status >= 200 && respuesta.status <= 299)
                alert('Se guardo bien .....')
            else
                alert('error...')
        } catch (error) {
            console.log('___>', error)
        }
    }

    return {
        registrar
    }
}

export default estudiantesData