import { useMutation, useQueryClient } from '@tanstack/react-query'

import { enqueueSnackbar } from 'notistack'

import { DeleteProjectLinksRequestSlice } from '@entities/slices/statuses'
import { EQueryValues } from '@shared/enums/query'

import type { UseMutationResult } from '@tanstack/react-query'

export const useDeleteProjectStatusCase = (): UseMutationResult<void, Error, string> => {
    const queryClient = useQueryClient()

    const execute = async (id: string): Promise<void> => {
        return DeleteProjectLinksRequestSlice(id)
    }

    return useMutation({
        mutationFn: execute,
        mutationKey: [EQueryValues.DeleteProjectStatusRequest],
        onSuccess: (): void => {
            enqueueSnackbar(
                'Запрос на смену статуса отменён',
                { variant: 'success' }
            )

            void queryClient.invalidateQueries({ queryKey: [EQueryValues.GetProjectStatusHistory]})
        }
    })
}
