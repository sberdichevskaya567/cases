import { useEffect, useState } from 'react'

import { BaseBadgesItem } from '@shared/ui/components/badge/base'

import { IconSuccess } from '@assets/icons/icon-success'

import { getReadableDate } from '@shared/utils/format/get-readable-date'

import { useGetProjectStatusLinksRequestCase } from '@entities/cases/statuses/get'

import { IconError, IconExpectation } from '@assets/icons'

import { useGetPackageStatusLinksRequestCase } from '@entities/cases/statuses/get'

import { TooltipWrapper } from '@features/wrappers'

import type { ReactNode } from 'react'

import type { IStatusEntity, IStatusHistoryInfo } from '@shared/interface/statuses/dto'

interface IInformationHistoryStatusesProps {
    metadataHistoryStatus: IStatusHistoryInfo
    type: IStatusEntity
}

const InformationHistoryStatuses = ({ metadataHistoryStatus, type }: IInformationHistoryStatusesProps): ReactNode => {
    const [userIsSuccess, setUserIsSuccess] = useState<{
        userId: string
        isSuccess: (boolean | null)
    }[]>([])

    const { mutateAsync: mutateAsyncProject } = useGetProjectStatusLinksRequestCase()
    const { mutateAsync: mutateAsyncPackage } = useGetPackageStatusLinksRequestCase()

    useEffect(() => {
        const requestDataProject = async (): Promise<void> => {
            await mutateAsyncProject(metadataHistoryStatus.id).then((res) => {
                res.answers.map((el) => {
                    setUserIsSuccess((prev) => [...prev,
                        { userId: el.user.id, isSuccess: el.is_success }])
                })
            })
        }

        const requestDataPackage = async (): Promise<void> => {
            await mutateAsyncPackage(metadataHistoryStatus.id).then((res) => {
                res.answers.map((el) => {
                    setUserIsSuccess((prev) => [...prev,
                        { userId: el.user.id, isSuccess: el.is_success }])
                })
            })
        }

        switch (type) {
            case 'project':
                requestDataProject().catch(console.error)
                break
            case 'package':
                requestDataPackage().catch(console.error)
                break
            default:
                break
        }
    }, [metadataHistoryStatus, type])

    return (
        <div className="flex flex-col text-mm gap-4">
            <div className="flex flex-col gap-1">
                <p className="font-medium text-text-dark">Инициатор</p>

                <p>{ metadataHistoryStatus.initiator.name }</p>
            </div>

            <div className="flex flex-col gap-1">
                <p className="font-medium text-text-dark">Старый статус</p>

                { metadataHistoryStatus.old_status !== undefined &&
                metadataHistoryStatus.old_status.name === undefined
                    ? <p>Не назначен</p>
                    : (
                        <TooltipWrapper className="w-fit"
                                        position="top"
                                        classNameTooltip="max-w-[360px]"
                                        content={ metadataHistoryStatus.old_status?.name }
                                        type="tooltip"
                        >
                            <BaseBadgesItem
                                isRoundedMd={ true }
                                isBgOpacity={ true }
                                className="bg-bg-blue-light3 max-w-[140px] truncate text-text-dark w-fit"
                                color={ metadataHistoryStatus.old_status?.color_text }
                                backgroundColor={ metadataHistoryStatus.old_status?.color_background }
                            >
                                { metadataHistoryStatus.old_status?.name }
                            </BaseBadgesItem>
                        </TooltipWrapper>
                    ) }

            </div>

            <div className="flex flex-col gap-1">
                <p className="font-medium text-text-dark">Новый статус</p>

                <TooltipWrapper classNameTooltip="max-w-[360px]"
                                position="top"
                                className="w-fit"
                                content={ metadataHistoryStatus.new_status?.name }
                                type="tooltip"
                >
                    <BaseBadgesItem
                        isRoundedMd={ true }
                        isBgOpacity={ true }
                        className="bg-bg-blue-light3 max-w-[140px] truncate text-text-dark w-fit"
                        color={ metadataHistoryStatus.new_status.color_text }
                        backgroundColor={ metadataHistoryStatus.new_status.color_background }
                    >
                        { metadataHistoryStatus.new_status.name }
                    </BaseBadgesItem>
                </TooltipWrapper>
            </div>

            <div className="flex flex-col gap-1">
                <p className="font-medium text-text-dark">Ответственные</p>

                <div className="flex flex-col gap-2">
                    { metadataHistoryStatus.users?.map((user) => (
                        <div className="flex gap-2 items-center" key={ user.id }>
                            { userIsSuccess.find((el) => el.userId === user.id)?.isSuccess === true
                                ? <IconSuccess color="#22AD5C" />
                                : userIsSuccess.find((el) => el.userId === user.id)?.isSuccess === false
                                    ? <IconError strokeColor="white" color="#F23030" />
                                    : <IconExpectation color="#BABFC7" /> }

                            <p>{ user.name }</p>
                        </div>
                    )) }
                </div>
            </div>

            <div className="flex flex-col gap-1">
                <p className="font-medium text-text-dark">Запрос создан</p>

                <p>{ getReadableDate(metadataHistoryStatus.created_at) }</p>
            </div>

            <div className="flex flex-col gap-1">
                <p className="font-medium text-text-dark">Последнее изменение</p>

                <p>{ getReadableDate(metadataHistoryStatus.updated_at) }</p>
            </div>
        </div>
    )
}

export default InformationHistoryStatuses
