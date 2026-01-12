import { FormProvider } from 'react-hook-form'
import { useParams } from 'react-router-dom'

import { useEffect, useState } from 'react'

import { SelectControlled } from '@shared/ui/components/select'

import { BaseBadgesItem } from '@shared/ui/components/badge/base'
import useStatusProjectEditPresenter from '@widgets/project/forms/presenters/status-project'

import useGetStatusAllowProjectSelectPresenter from '@widgets/project/forms/presenters/status-project/select'

import { useGetProjectByIdCase, useMutateProjectByIdCase } from '@entities/cases/projects/get'

import { useGetProjectStatusInfoCase } from '@entities/cases/statuses/get/get-project-status-link-info'

import StatusChangeConfirmationBlock from '@features/project/status-change-confirmation-block'

import { RequiredFieldError } from '@shared/utils/validation/constant'

import type { ReactNode } from 'react'

import type { IProjectsOrPackageStatusLinkInfoDto } from '@shared/interface/statuses/dto'

const StatusProjectEditForm = (): ReactNode => {
    const { projectSlug } = useParams()
    const { form, handleSubmitCallback } = useStatusProjectEditPresenter()
    const { data: projectData } = useGetProjectByIdCase(projectSlug)
    const status = projectData?.status

    const [dataStatus, setDataStatus] = useState<IProjectsOrPackageStatusLinkInfoDto | undefined>(undefined)

    const [selectedStatus, setSelectedStatus] = useState<string | undefined>(undefined)

    const { statusSelectProps } = useGetStatusAllowProjectSelectPresenter({ id: projectSlug, statusId: status?.id })
    const { mutateAsync: statusInfo } = useGetProjectStatusInfoCase()

    const { mutateAsync: statusProjectData } = useMutateProjectByIdCase()
    const watchedStatus = form.watch(form.register('projectStatusId').name)

    useEffect(() => {
        statusProjectData(projectSlug).then(() => {
            watchedStatus !== undefined &&
            statusInfo(watchedStatus).then((statusLink) => {
                setDataStatus(statusLink)
            }).catch(console.error)
        }).catch(console.error)
    }, [statusProjectData, watchedStatus])

    useEffect(() => {
        setSelectedStatus(watchedStatus)
    }, [watchedStatus])

    return (

        <FormProvider { ...form }>
            <form
                id="status-project-edit-form"
                onSubmit={ handleSubmitCallback }
                className="max-w-[800px] flex flex-col gap-6"
            >
                <div className="flex flex-col gap-6">
                    { status && (
                        <div className="flex gap-2">
                            <p>Текущий статус</p>

                            <BaseBadgesItem
                                key={ status.id }
                                isRoundedMd={ true }
                                isBgOpacity={ true }
                                backgroundColor={ status.color_background }
                                color={ status.color_text }
                                className="flex items-center"
                            >
                                { status.name }
                            </BaseBadgesItem>

                        </div>
                    ) }

                    <div>
                        <SelectControlled
                            label="Укажите новый статус проекта"
                            isRequired={ true }
                            name={ form.register('projectStatusId').name }
                            className="max-w-[800px]"
                            placeholder="Укажите статус"
                            error={ RequiredFieldError.message }
                            { ...statusSelectProps }
                        />
                    </div>

                    { selectedStatus !== undefined && dataStatus?.users !== undefined &&

                        <StatusChangeConfirmationBlock agreementType={ dataStatus?.agreement_type } users={ dataStatus?.users } /> }

                </div>
            </form>
        </FormProvider>
    )
}

export default StatusProjectEditForm
