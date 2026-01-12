import { useEffect, useState } from 'react'

import useHistoryStatusProjectPresenter from '@widgets/project/history/presenter'
import { useAuthContext } from '@shared/store/auth'
import EmptyTableState from '@features/table/empty'
import Sidebar from '@features/sidebar'
import DropDownSidebarHistoryStatusProject from '@features/sidebar/tools/dropdown-item/history-status-project'
import TabInformation from '@widgets/sidebar/tabs-sidebar/tabs/information'
import InformationHistoryStatuses from '@widgets/information/history-status'
import { StatusesType } from '@shared/enums/statuses'
import { TableComponent } from '@shared/ui/components'
import SidebarRequestStatusButtons from '@features/sidebar/tools/button-group/status-history'

import { useGetProjectStatusLinksRequestCase } from '@entities/cases/statuses/get/get-project-status-links-request'

import type { FC } from 'react'

const HistoryStatusProject: FC = () => {
    const {
        refTable,
        gridOptions,
        metadataHistoryStatusProject,
        idRow,
        sidebar,
        isEmpty,
        onUpdateHistoryData
    } = useHistoryStatusProjectPresenter()

    const { user } = useAuthContext()

    const isInitiator = metadataHistoryStatusProject?.initiator.id === user?.id
    const isResponsible = metadataHistoryStatusProject?.users.find((el) => el.id === user?.id)
    const isSuccess = metadataHistoryStatusProject?.is_success !== null
    const [isAnswer, setIsAnswer] = useState<boolean | null>()

    const { mutateAsync: mutateAsyncProject } = useGetProjectStatusLinksRequestCase()

    useEffect(() => {
        const requestDataStatus = async (): Promise<void> => {
            if (metadataHistoryStatusProject) {
                await mutateAsyncProject(metadataHistoryStatusProject.id).then((res) => {
                    res.answers.map((userArr) => {
                        if (userArr.user.id === user?.id) {
                            setIsAnswer(userArr.is_success)
                        }
                    })
                })
            }
        }
        requestDataStatus().catch(console.error)
    }, [metadataHistoryStatusProject])

    return (
        <div className="lex flex-col h-full gap-4">
            { isEmpty
                ? (
                    <EmptyTableState
                        isButtonHidden={ true }
                        subText={ 'На данный момент история изменения статусов отсутствует.\nВсе изменения статусов будут отображены здесь по мере\nих возникновения.' }
                    />
                )
                : (
                    <>
                        { metadataHistoryStatusProject && (
                            <Sidebar
                                sidebar={ sidebar }
                                title="Запрос на смену статуса проекта"
                                dropDownContent={ isInitiator && !isSuccess
                                    ? (
                                        <DropDownSidebarHistoryStatusProject
                                            sidebar={ sidebar }
                                            idRow={ idRow }
                                            handleOnUpdateData={ onUpdateHistoryData }
                                        />
                                    )
                                    : undefined }
                            >
                                <TabInformation>
                                    <InformationHistoryStatuses type="project"
                                                                metadataHistoryStatus={ metadataHistoryStatusProject }
                                    />

                                    { (!isInitiator || isInitiator && isAnswer === null) && !isSuccess &&
                                        isResponsible && isAnswer === null &&
                                        (
                                            <SidebarRequestStatusButtons id={ idRow }
                                                                         className="absolute bottom-0"
                                                                         sidebar={ sidebar }
                                                                         type={ StatusesType.Project }
                                                                         handleOnUpdateData={ onUpdateHistoryData }
                                            />
                                        ) }
                                </TabInformation>
                            </Sidebar>
                        ) }

                        <div className="max-w-[1600px] w-full h-full">
                            <TableComponent refTable={ refTable } gridOptions={ gridOptions } />
                        </div>
                    </>
                ) }
        </div>
    )
}

export default HistoryStatusProject
