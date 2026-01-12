import { Button } from '@shared/ui/components'

import { StatusesType } from '@shared/enums/statuses'

import {
    usePostAnswerOnStatusChangeRequestProjectCase
} from '@entities/cases/statuses/post/answer-on-status-change-request-project'

import {
    usePostAnswerOnStatusChangeRequestPackageCase
} from '@entities/cases/statuses/post/answer-on-status-change-request-package'

import classname from './index.module.scss'

import type { INodeProps } from '@shared/interface'
import type { ReactNode } from 'react'
import type { IUseSidebarResult } from '@shared/hook/sidebar'

interface ISidebarRequestStatusButtons extends INodeProps<HTMLDivElement> {
    sidebar: IUseSidebarResult
    type: StatusesType

    handleOnUpdateData(): void
}

const SidebarRequestStatusButtons = ({
                                         id,
                                         className,
                                         sidebar,
                                         type,
                                         handleOnUpdateData
                                     }: ISidebarRequestStatusButtons): ReactNode => {
    const { mutateAsync: changeStatusProject } = usePostAnswerOnStatusChangeRequestProjectCase()
    const { mutateAsync: changeStatusPackage } = usePostAnswerOnStatusChangeRequestPackageCase()

    const handleOnAnswer = async (isSuccess: boolean): Promise<void> => {
        if (id === undefined) return

        const changeStatus = {
            [StatusesType.Project]: changeStatusProject,
            [StatusesType.Package]: changeStatusPackage,
        }[type]

        await changeStatus?.({ request_id: id, is_success: isSuccess })

        sidebar.handleOnClose()()
        handleOnUpdateData()
    }

    return (
        <div
            className={ `${classname['button-group-wrapper']} ${className}` }
        >
            <Button
                color="secondary"
                variant="smooth"
                onClick={ async (): Promise<void> => handleOnAnswer(false) }
            >
                Отказать
            </Button>

            <Button
                color="primary"
                variant="smooth"
                onClick={ async (): Promise<void> => handleOnAnswer(true) }
            >
                Подтвердить
            </Button>
        </div>
    )
}

export default SidebarRequestStatusButtons
