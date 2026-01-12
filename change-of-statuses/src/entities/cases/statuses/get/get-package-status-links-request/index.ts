import { useMutation } from '@tanstack/react-query'

import { GetPackageStatusLinksRequestSlice } from '@entities/slices/statuses'
import { EQueryValues } from '@shared/enums/query'

import type { UseMutationResult } from '@tanstack/react-query'
import type { IRequestByPackageDto } from '@shared/interface/statuses/dto'

export const useGetPackageStatusLinksRequestCase = (): UseMutationResult<IRequestByPackageDto, Error, string> => {
    const execute = async (requestId: string): Promise<IRequestByPackageDto> => {
        return GetPackageStatusLinksRequestSlice(requestId)
    }

    return useMutation({ mutationFn: execute, mutationKey: [EQueryValues.GetPackageStatusLinksRequest]})
}