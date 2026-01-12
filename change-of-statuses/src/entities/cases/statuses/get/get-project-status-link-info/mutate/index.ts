import { useMutation } from '@tanstack/react-query'

import { GetProjectsStatusLinkInfoSlice } from '@entities/slices/statuses'
import { EQueryValues } from '@shared/enums/query'

import type { UseMutationResult } from '@tanstack/react-query'

import type { IProjectsOrPackageStatusLinkInfoDto } from '@shared/interface/statuses/dto'

export const useGetProjectStatusInfoCase = ():
    UseMutationResult<IProjectsOrPackageStatusLinkInfoDto, Error, string> => {
    const execute = async (projectStatusId: string): Promise<IProjectsOrPackageStatusLinkInfoDto> => {
        return GetProjectsStatusLinkInfoSlice(projectStatusId)
    }

    return useMutation({ mutationFn: execute, mutationKey: [EQueryValues.GetProjectStatusLinkInfo]})
}
