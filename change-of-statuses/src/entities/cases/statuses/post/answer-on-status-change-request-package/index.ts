import { useMutation, useQueryClient } from '@tanstack/react-query'

import { enqueueSnackbar } from 'notistack'

import { EQueryValues } from '@shared/enums/query'

import { PostAnswerOnStatusChangeRequestPackageSlice } from '@entities/slices/statuses'

import type { UseMutationResult } from '@tanstack/react-query'

import type { IPostAnswerOnStatusChangeRequestPort } from '@shared/interface/statuses/port'

import type { AxiosError } from 'axios'
import type { IAnswerOnStatusChangeRequestError, IRequestByProjectDto } from '@shared/interface/statuses/dto'

type IErrorCallback = (err: AxiosError<IAnswerOnStatusChangeRequestError>) => void
type IPostAnswerOnStatusChangeRequestReturn = UseMutationResult<void, Error, IPostAnswerOnStatusChangeRequestPort>

export const usePostAnswerOnStatusChangeRequestPackageCase = (onError?: IErrorCallback):
    IPostAnswerOnStatusChangeRequestReturn => {
    const queryClient = useQueryClient()

    const execute = async (port: IPostAnswerOnStatusChangeRequestPort): Promise<void> => {
        return PostAnswerOnStatusChangeRequestPackageSlice(port)
    }

    const showSnackbar = (isSuccess: boolean, isDoneRequest?: boolean): void => {
        enqueueSnackbar(
            isDoneRequest === true
                ? 'Статус пакета изменён'
                : isSuccess
                    ? 'Запрос на смену статуса подтверждён'
                    : 'Вы отказали в смене статуса пакета',
            { variant: 'success' }
        )
    }

    return useMutation({
        mutationFn: execute,
        onError,
        mutationKey: [EQueryValues.PostAttachStatusPackage],
        onSuccess: (_, variables): void => {
            void queryClient.fetchQuery<IRequestByProjectDto[]>({ queryKey: [EQueryValues.GetRequestByPackage]}).
            then((data) => {
                const isDoneRequest = data.find((item) => item.id === variables.request_id)?.is_success
                showSnackbar(variables.is_success, isDoneRequest)
            })
        }
    })
}