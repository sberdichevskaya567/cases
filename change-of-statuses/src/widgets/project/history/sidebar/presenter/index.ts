import { useModalState } from '@shared/store/modal'

import { ModalKeys } from '@shared/enums/modal'

import type { ICancelingStatusChangeRequestModalProps } from '@features/render-modal/interface'

import type { IUseSidebarResult } from '@shared/hook/sidebar'

interface IHistoryStatusesProjectSidebarPresenterReturn {
    cancelingStatusProjectChangeFunc(_: string): Promise<void>
    cancelingStatusPackageChangeFunc(_: string): Promise<void>
}

interface IUseHistoryStatusesProjectSidebarPresenterProps {
    sidebar: IUseSidebarResult
    onUpdateData(): void
}

export const useHistoryStatusesSidebarPresenter = ({
                                                       sidebar, onUpdateData
                                                   }: IUseHistoryStatusesProjectSidebarPresenterProps):
    IHistoryStatusesProjectSidebarPresenterReturn => {
    // eslint-disable-next-line @typescript-eslint/unbound-method
    const { openModal } = useModalState()

    const cancelingStatusProjectChangeFunc = async (id: string): Promise<void> => {
        const cancelingStatusProjectChangeProps: ICancelingStatusChangeRequestModalProps = {
            requestId: id,
            handleCloseSidebar: sidebar.handleOnClose(),
            handleUpdateTable: onUpdateData
        }
        openModal(ModalKeys.CancelingStatusProjectChangeRequest, cancelingStatusProjectChangeProps)

        return Promise.resolve()
    }

    const cancelingStatusPackageChangeFunc = async (id: string): Promise<void> => {
        const cancelingStatusPackageChangeProps: ICancelingStatusChangeRequestModalProps = {
            requestId: id,
            handleCloseSidebar: sidebar.handleOnClose(),
            handleUpdateTable: onUpdateData
        }
        openModal(ModalKeys.CancelingStatusPackageChangeRequest, cancelingStatusPackageChangeProps)

        return Promise.resolve()
    }

    return {
        cancelingStatusProjectChangeFunc,
        cancelingStatusPackageChangeFunc
    }
}
