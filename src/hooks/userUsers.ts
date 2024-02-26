import { useEffect, useState } from 'react'

import userService, { User } from '../services/userService.ts'
import { CanceledError } from '../services/apiClient.ts'

const useUsers = () => {

    const [users, setUsers] = useState<User[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        setIsLoading(true)
        const { request, controller: cancel } = userService.getAll<User>()
        request
            .then((response) => {
                setUsers(response.data)
                setIsLoading(false)
            })
            .catch((err) => {
               if(err instanceof CanceledError) return
                setError(err.message)
                setIsLoading(false)
            })

        return () => cancel.abort()

    }, [])

    return { users, isLoading, error, setUsers, setError }

}

export default useUsers