import { axiosConfig } from '@shared/axios'

import { PACKAGE_PREFIX, PROJECT_PREFIX } from '..'

import type {
    IPostAnswerOnStatusChangeRequestPort,
} from '@shared/interface/statuses/port'

import type { AxiosResponse } from 'axios'

const PostAnswerOnStatusChangeRequestProjectSlice = async ({
                                                               request_id: requestId, ...port
                                                           }: IPostAnswerOnStatusChangeRequestPort): Promise<void> => {
    return axiosConfig.post(`${PROJECT_PREFIX}/links/request/answer/${requestId}`, port).then((res: AxiosResponse<void>) => res.data)
}

const PostAnswerOnStatusChangeRequestPackageSlice = async ({
                                                               request_id: requestId, ...port
                                                           }: IPostAnswerOnStatusChangeRequestPort): Promise<void> => {
    return axiosConfig.post(`${PACKAGE_PREFIX}/links/request/answer/${requestId}`, port).then((res: AxiosResponse<void>) => res.data)
}

export {
    PostAnswerOnStatusChangeRequestProjectSlice,
    PostAnswerOnStatusChangeRequestPackageSlice
}