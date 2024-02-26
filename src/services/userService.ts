import createHttpService from './httpService.ts'
export interface User {
id: number,
name: string,
}

export default createHttpService('/users');