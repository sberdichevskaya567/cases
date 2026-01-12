import { axiosConfig } from '@shared/axios'

import { PROJECT_PREFIX } from '..'

import type { AxiosResponse } from 'axios'


const DeleteProjectLinksRequestSlice = async (id: string): Promise<void> => {
    return axiosConfig.delete(`${PROJECT_PREFIX}/links/request/${id}`).then((res: AxiosResponse<void>) => res.data)
}

export {
    DeleteProjectLinksRequestSlice
}