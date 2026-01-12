import { useMutation } from '@tanstack/react-query'

import { enqueueSnackbar } from 'notistack'

import { PostProjectStatusesSlice } from '@entities/slices/projects'
import { EQueryValues } from '@shared/enums/query'

import type { UseMutationResult } from '@tanstack/react-query'

import type { IProjectStatusesUpdatePort, IStatusProjectEditError, IStatusProjectEditPort } from '@shared/interface/projects'

import type { AxiosError } from 'axios'

type IErrorCallback = (err: AxiosError<IStatusProjectEditError>) => void
type IPostProjectStatusReturn = UseMutationResult<IProjectStatusesUpdatePort, Error, IStatusProjectEditPort>

export const useProjectStatusesCase = (onError?: IErrorCallback): IPostProjectStatusReturn => {
    const execute = async ({ projectStatusId }: IStatusProjectEditPort): Promise<IProjectStatusesUpdatePort> => {
        return PostProjectStatusesSlice({ projectStatusId })
    }

    return useMutation({
        mutationFn: execute,
        onError,
        mutationKey: [EQueryValues.PostProjectStatuses],
        onSuccess: (): void => {
            enqueueSnackbar('Запрос создан', { variant: 'success' })
        }
    })
}
