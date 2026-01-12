import { useQuery } from '@tanstack/react-query'

import { EQueryValues } from '@shared/enums/query'
import { GetRequestByProjectSlice } from '@entities/slices/statuses'

import type { UseQueryResult } from '@tanstack/react-query'
import type { IRequestByProjectDto } from '@shared/interface/statuses/dto'

export const useGetRequestByProjectCase = (projectId: string): UseQueryResult<IRequestByProjectDto[], Error> => {
    const execute = async (): Promise<IRequestByProjectDto[]> => {
        return GetRequestByProjectSlice(projectId)
    }

    return useQuery({ queryFn: execute, queryKey: [EQueryValues.GetRequestByProject]})
}
