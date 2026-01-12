import { useQuery } from '@tanstack/react-query'

import { GetStatusesByProjectIdSlice } from '@entities/slices/statuses'
import { EQueryValues } from '@shared/enums/query'

import type { UseQueryResult } from '@tanstack/react-query'

import type { IGetStatusesByProjectDto } from '@shared/interface/statuses/dto'
import type { IGetPagedDataParams } from '@shared/interface'

export const useGetProjectAllStatuses = (params: IGetPagedDataParams):
    UseQueryResult<IGetStatusesByProjectDto, Error> => {
    const execute = async (): Promise<IGetStatusesByProjectDto> => {
        return GetStatusesByProjectIdSlice(params)
    }

    return useQuery({ queryFn: execute, queryKey: [EQueryValues.GetProjectAllStatuses, params]})
}
