import { axiosConfig } from '@shared/axios'

import { PROJECT_PREFIX, PACKAGE_PREFIX } from '..'

import type { IGetPagedDataNoSortParams } from '@shared/interface'

import type {
    IProjectsOrPackageStatusLinkInfoDto,
    IRequestByProjectDto,
    IRequestByPackageDto,
    IGetStatusesByProjectDto
} from '@shared/interface/statuses/dto'

import type { AxiosResponse } from 'axios'

const GetRequestByProjectSlice = async (projectId: string): Promise<IRequestByProjectDto[]> => {
    return axiosConfig.get<IRequestByProjectDto[]>(`${PROJECT_PREFIX}/links/request/list-by-project/${projectId}`).then((res) => res.data)
}

const GetProjectsStatusLinkInfoSlice = async (projectStatusId: string):
    Promise<IProjectsOrPackageStatusLinkInfoDto> => {
    return axiosConfig.get<IProjectsOrPackageStatusLinkInfoDto>(`${PROJECT_PREFIX}/links/${projectStatusId}`).then((res) => res.data)
}

const GetProjectStatusLinksRequestSlice = async (requestId: string): Promise<IRequestByProjectDto> => {
    return axiosConfig.get<IRequestByProjectDto>(`${PROJECT_PREFIX}/links/request/${requestId}`).then((res) => res.data)
}

const GetPackageStatusLinksRequestSlice = async (requestId: string): Promise<IRequestByPackageDto> => {
    return axiosConfig.get<IRequestByPackageDto>(`${PACKAGE_PREFIX}/links/request/${requestId}`).then((res) => res.data)
}

const GetStatusesByProjectIdSlice = async ({ id, ...params }: IGetPagedDataNoSortParams):
    Promise<IGetStatusesByProjectDto> => {
    return axiosConfig.get(`${PROJECT_PREFIX}/links/by-project/${id}`, { params }).then((res: AxiosResponse<IGetStatusesByProjectDto>) => res.data)
}

export { GetProjectStatusLinksRequestSlice, GetProjectsStatusLinkInfoSlice, GetRequestByProjectSlice, GetPackageStatusLinksRequestSlice, GetStatusesByProjectIdSlice }