import { useEffect, useEffectEvent } from 'react'
import api from '../../services/api'
import Button from "../../components/Button"
import TopBackground from "../../components/TopBackground"
import { useState } from 'react'
import {Container, ContainerUsers, Title, CardUsers, TrashIcon, AvatarUser} from './styles'
import Trash from '../../assets/trash.svg'
import { Navigate, useNavigate } from 'react-router-dom'


function ListUsers(){

    const [users, setUsers] = useState([])

    const navigate = useNavigate()


    
    useEffect(()=>{
        async function getUsers() {
            const { data } = await api.get('/usuarios')
            setUsers(data)
        }
        getUsers()
    }, [])

    async function deleteUsers(id){
        await api.delete(`/usuarios/${id}`)

        const updatedUsers  = users.filter( user => user.id !== id)

        setUsers(updatedUsers)
    }

    return (
        <Container>
            <TopBackground/>
            
            <Title>Lista de Usuários</Title>
            
            <ContainerUsers>
            {users.map( (element)=>(
                <CardUsers key={element.id}>
                <AvatarUser src={`https://api.dicebear.com/9.x/bottts-neutral/svg?seed=${element.id}`}/>
                <div>
                    <h3>{element.name}</h3>
                    <p>{element.age}</p>
                    <p>{element.email}</p>
                </div>
                <TrashIcon src={Trash} onClick={() => deleteUsers(element.id)}/>
                </CardUsers>

            ))}
            </ContainerUsers>
            
            <Button type="button" onClick={()=>navigate('/')}>voltar</Button>
        </Container>
    )
}

export default ListUsers