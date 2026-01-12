import { useMutation } from '@tanstack/react-query'

import { GetProjectStatusLinksRequestSlice } from '@entities/slices/statuses'
import { EQueryValues } from '@shared/enums/query'

import type { UseMutationResult } from '@tanstack/react-query'
import type { IRequestByProjectDto } from '@shared/interface/statuses/dto'

export const useGetProjectStatusLinksRequestCase = (): UseMutationResult<IRequestByProjectDto, Error, string> => {
    const execute = async (requestId: string): Promise<IRequestByProjectDto> => {
        return GetProjectStatusLinksRequestSlice(requestId)
    }

    return useMutation({ mutationFn: execute, mutationKey: [EQueryValues.GetProjectStatusLinksRequest]})
}
