import { useModalState } from '@shared/store/modal'
import { ModalKeys } from '@shared/enums/modal'
import { Button, CustomModal, ModalTitle } from '@shared/ui/components'

import { useDeleteProjectStatusCase } from '@entities/cases/statuses/delete-project-status'

import type { ReactNode } from 'react'
import type { ICancelingStatusChangeRequestModalProps } from '@features/render-modal/interface'

const MODAL_KEY = ModalKeys.CancelingStatusProjectChangeRequest

const CancelingStatusChangeRequestModal = ({
                                               requestId,
                                               handleCloseSidebar,
                                               handleUpdateTable
                                           }: ICancelingStatusChangeRequestModalProps): ReactNode => {
    const { isModalOpen, closeModal } = useModalState((state) => {
        return {
            isModalOpen: state.isModalOpen(MODAL_KEY),
            closeModal: (): void => {
                state.closeModal(MODAL_KEY)
            }
        }
    })

    const { mutateAsync: requestData } = useDeleteProjectStatusCase()

    const handleCloseModal = (): void => {
        closeModal()
    }

    const handleCancelingRequest = async (): Promise<void> => {
        await requestData(requestId).then(() => {
            closeModal()
            handleCloseSidebar()
            handleUpdateTable()
        })
        closeModal()
    }

    const onCloseModal = handleCloseModal

    return (
        <CustomModal isOpen={ isModalOpen } onClose={ handleCloseModal }>
            <ModalTitle title="Подтверждение отмены запроса" handleCloseModal={ onCloseModal } />

            <div className="flex flex-col">
                <p className="text-mm text-text-gray mb-[20px] whitespace-pre">
                    { 'Вы действительно хотите отменить запрос на смену\nстатуса проекта?' }
                </p>

                <div className="w-full flex justify-end items-center gap-3">
                    <Button
                        size="small"
                        fill="outline"
                        variant="smooth"
                        color="cancel"
                        onClick={ handleCloseModal }
                    >
                        Закрыть
                    </Button>

                    <Button
                        color="error"
                        variant="smooth"
                        size="small"
                        onClick={ handleCancelingRequest }
                    >
                        Продолжить
                    </Button>
                </div>

            </div>
        </CustomModal>
    )
}

export default CancelingStatusChangeRequestModal
