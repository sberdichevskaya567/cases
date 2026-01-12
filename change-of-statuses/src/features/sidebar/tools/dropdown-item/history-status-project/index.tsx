import { DropdownItem } from '@shared/ui/components'
import { IconError } from '@assets/icons/icon-error'

import { RenderModal } from '@features/render-modal'
import { ModalKeys } from '@shared/enums/modal'

import { useHistoryStatusesSidebarPresenter } from '@widgets/project/history/sidebar/presenter'

import type { ReactNode } from 'react'
import type { IUseSidebarResult } from '@shared/hook/sidebar'

interface IDropDownSidebarHistoryStatusProjectProps {
    sidebar: IUseSidebarResult
    idRow: string
    handleOnUpdateData(): void
}

const DropDownSidebarHistoryStatusProject = ({
                                                 sidebar,
                                                 idRow,
                                                 handleOnUpdateData
                                             }: IDropDownSidebarHistoryStatusProjectProps): ReactNode => {
    const {
        cancelingStatusProjectChangeFunc
    } = useHistoryStatusesSidebarPresenter({
        sidebar,
        onUpdateData: handleOnUpdateData
    })

    const handleOnCancelingStatusProjectChange = async (): Promise<void> => {
        await cancelingStatusProjectChangeFunc(idRow)
    }

    return (
        <>
            <RenderModal currentModalKey={ ModalKeys.CancelingStatusProjectChangeRequest } />

            <DropdownItem onClick={ handleOnCancelingStatusProjectChange }>
                <p className="flex flex-row gap-2 items-center ">
                    <IconError strokeColor="#F23030" color="white" />

                    <span className="text-text-validation-text">
            Отменить запрос
          </span>
                </p>
            </DropdownItem>
        </>
    )
}

export default DropDownSidebarHistoryStatusProject
