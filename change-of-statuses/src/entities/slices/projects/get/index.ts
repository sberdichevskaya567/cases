import { axiosConfig } from '@shared/axios'

import { PREFIX } from '..'

import type { AxiosResponse } from 'axios'
import type {
    IProject,
} from '@shared/interface/projects'

const GetProjectByIdSlice = async (id: string): Promise<IProject> => {
    return axiosConfig.get(`${PREFIX}/${id}`).then((res: AxiosResponse<IProject>) => res.data)
}

export { GetProjectByIdSlice }