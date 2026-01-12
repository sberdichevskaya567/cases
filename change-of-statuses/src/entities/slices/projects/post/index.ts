import { axiosConfig } from '@shared/axios'

import { PREFIX } from '..'

import type {
    IProjectStatusesUpdatePort,
    IStatusProjectEditPort
} from '@shared/interface/projects'


const PostProjectStatusesSlice = async ({
                                            projectStatusId
                                        }: IStatusProjectEditPort): Promise<IProjectStatusesUpdatePort> => {
    return axiosConfig.post<IProjectStatusesUpdatePort>(`${PREFIX}/status/links/request/${projectStatusId}`).then((res) => res.data)
}

export {
    PostProjectStatusesSlice
}
