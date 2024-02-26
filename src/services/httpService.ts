import apiClient from './apiClient.ts'

interface Entity {
    id: string;
}

class HttpService {

    endpoint: string;

    constructor(endpoint: string) {
        this.endpoint = endpoint;
    }

    getAll<T>(){

        const controller = new AbortController();
        const request = apiClient.get<T[]>(this.endpoint, { signal: controller.signal });
        return { request, controller };
    }

    delete(id: string){
        return apiClient.delete(`${this.endpoint}/${id}`);
    }

    create<T>(entity: T){
        return apiClient.post(this.endpoint, entity);
    }

    update<T extends Entity>(entity: T){
        return apiClient.patch(`${this.endpoint}/${entity.id}`, entity);
    }

}

const createHttpService = (endpoint: string) => {
    return new HttpService(endpoint);
}
export default createHttpService;