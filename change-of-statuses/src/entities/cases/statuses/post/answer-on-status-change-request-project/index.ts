import { useMutation, useQueryClient } from '@tanstack/react-query'

import { enqueueSnackbar } from 'notistack'

import { PostAnswerOnStatusChangeRequestProjectSlice } from '@entities/slices/statuses'

import { EQueryValues } from '@shared/enums/query'

import type { UseMutationResult } from '@tanstack/react-query'

import type { IAnswerOnStatusChangeRequestError, IRequestByProjectDto } from '@shared/interface/statuses/dto'

import type { AxiosError } from 'axios'
import type { IPostAnswerOnStatusChangeRequestPort } from '@shared/interface/statuses/port'

type IErrorCallback = (err: AxiosError<IAnswerOnStatusChangeRequestError>) => void
type IPostAnswerOnStatusChangeRequestReturn = UseMutationResult<void, Error, IPostAnswerOnStatusChangeRequestPort>

export const usePostAnswerOnStatusChangeRequestProjectCase = (onError?: IErrorCallback):
    IPostAnswerOnStatusChangeRequestReturn => {
    const queryClient = useQueryClient()

    const execute = async (port: IPostAnswerOnStatusChangeRequestPort): Promise<void> => {
        return PostAnswerOnStatusChangeRequestProjectSlice(port)
    }

    const showSnackbar = (isSuccess: boolean, isDoneRequest?: boolean): void => {
        enqueueSnackbar(
            isDoneRequest === true
                ? 'Статус проекта изменён'
                : isSuccess
                    ? 'Запрос на смену статуса подтверждён'
                    : 'Вы отказали в смене статуса проекта',
            { variant: 'success' }
        )
    }

    return useMutation({
        mutationFn: execute,
        onError,
        mutationKey: [EQueryValues.PostAttachStatusProject],
        onSuccess: (_, variables): void => {
            void queryClient.fetchQuery<IRequestByProjectDto[]>({ queryKey: [EQueryValues.GetRequestByProject]}).
            then((data) => {
                const isDoneRequest = data.find((item) => item.id === variables.request_id)?.is_success
                showSnackbar(variables.is_success, isDoneRequest)
            })
        }
    })
}
