import { useForm, type UseFormReturn } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import { useNavigate, useParams } from 'react-router-dom'

import { compact } from 'lodash'

import { EditStatusProjectSchema } from '@shared/utils/validation/schemes/project/edit-status-project'

import { usePageBlocker } from '@shared/hook/page-blocker'
import { ModalKeys } from '@shared/enums/modal'

import { useProjectStatusesCase } from '@entities/cases/projects/post'

import { useGetRequestByProjectCase } from '@entities/cases/statuses/get/get-request-by-project/query'

import { useModalState } from '@shared/store/modal'

import { useGetProjectStatusInfoCase } from '@entities/cases/statuses/get/get-project-status-link-info'

import { useAuthContext } from '@shared/store/auth'

import {
    usePostAnswerOnStatusChangeRequestProjectCase
} from '@entities/cases/statuses/post/answer-on-status-change-request-project'

import { EResponsibleForStatus } from '@shared/enums/responsible-for-status'

import { StatusesError } from '@shared/enums/statuses'

import type { IDeleteProjectStatusError, IStatusProjectEditPort } from '@shared/interface/projects'

import type { BaseSyntheticEvent } from 'react'
import type { AxiosError } from 'axios'

interface IStatusProjectEditPresenterReturn {
    form: UseFormReturn<IStatusProjectEditPort>

    handleSubmitCallback(e?: BaseSyntheticEvent): Promise<void>
}

const useStatusProjectEditPresenter = (): IStatusProjectEditPresenterReturn => {
    const {
        // eslint-disable-next-line @typescript-eslint/unbound-method
        handleClickAccept
    } = usePageBlocker({
        blockModalKey: ModalKeys.CancelStatusProjectEdit
    })

    const form = useForm<IStatusProjectEditPort>({
        resolver: yupResolver<IStatusProjectEditPort>(EditStatusProjectSchema())
    })

    const { mutateAsync: updateProjectStatuses } = useProjectStatusesCase()
    // eslint-disable-next-line @typescript-eslint/unbound-method
    const { openModal } = useModalState()

    const handleOpenModal = (): void => {
        openModal(ModalKeys.ImpossibleChangeStatus, { type: 'project' })
    }

    const navigate = useNavigate()
    const { projectSlug } = useParams()

    const { data: requestData } = useGetRequestByProjectCase(projectSlug)
    const { mutateAsync: statusInfo } = useGetProjectStatusInfoCase()

    const { mutateAsync: answerOnStatusChangeRequest } = usePostAnswerOnStatusChangeRequestProjectCase()

    const { user: userInfo } = useAuthContext()
    const userId = userInfo?.id as string

    const handleEditStatusProject = form.handleSubmit(async (formData: IStatusProjectEditPort): Promise<void> => {
        const requestBodyData: IStatusProjectEditPort = {
            projectStatusId: formData.projectStatusId
        }
        const res = await statusInfo(requestBodyData.projectStatusId)
        const agreementType = res.agreement_type

        const isResponsiblePerson = compact(res.users).find((user) => user.id === userId)

        if (requestData && requestData.length > 0 && requestData[0].is_success === null) {
            handleOpenModal()
        } else {
            await updateProjectStatuses(requestBodyData).then((resRequest) => {
                if (agreementType === EResponsibleForStatus['От одного из представленных'] && isResponsiblePerson ||
                    agreementType === EResponsibleForStatus['От всех'] && isResponsiblePerson?.id === userId) {
                    answerOnStatusChangeRequest({
                        is_success: true,
                        request_id: resRequest.id
                    }).catch(console.error)
                }
            }).catch(async (reason: Promise<AxiosError<IDeleteProjectStatusError>>) => {
                const error = await reason

                if (error.response === undefined) return

                switch (error.response.data.type) {
                    case StatusesError.Not_Unique:
                        openModal?.(ModalKeys.ImpossibleChangeStatus, { type: 'project' })
                        break
                    default:
                        await Promise.reject()
                }

                await Promise.reject()
            })

            navigate(-1)

            handleClickAccept()
        }
    })

    return {
        form,
        handleSubmitCallback: handleEditStatusProject
    }
}

export default useStatusProjectEditPresenter
