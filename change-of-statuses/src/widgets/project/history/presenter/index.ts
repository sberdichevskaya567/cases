import { type RefObject, useRef, useState } from 'react'

import { useParams } from 'react-router-dom'

import { type IUseSidebarResult, useSidebar } from '@shared/hook/sidebar'

import { DEFAULT_COL_DEF } from '@shared/ui/components/table/consts'

import ControlHistoryStatusTableInitiatorCell from '@features/table/history-status/initiator'
import ControlHistoryStatusTableResponsibleCell from '@features/table/history-status/responsible'
import ControlHistoryStatusTableDataCell from '@features/table/history-status/data'

import { useMutateProjectStatusHistory } from '@entities/cases/projects/get-status-history'

import ControlHistoryStatusTableOldStatusCell from '@features/table/history-status/old-status'

import ControlHistoryStatusTableNewStatusCell from '@features/table/history-status/new-status'

import type { IStatusHistoryInfo } from '@shared/interface/statuses/dto'

import type {
    ColDef,
    GridOptions,
    ICellRendererParams,
    IServerSideDatasource,
    IServerSideGetRowsParams,
    RowClickedEvent
} from '@ag-grid-community/core'
import type { AgGridReact } from '@ag-grid-community/react'

interface IReturnUseHistoryStatusProjectPresenter {
    refTable: RefObject<AgGridReact>
    idRow: string
    sidebar: IUseSidebarResult
    gridOptions: GridOptions
    metadataHistoryStatusProject: IStatusHistoryInfo | undefined
    isEmpty: boolean

    onUpdateHistoryData(): void
}

const LIMIT = 10

const columns: ColDef[] = [
    {
        headerName: 'Инициатор',
        headerClass: 'ml-8',
        flex: 10,
        field: 'initiator',
        autoHeight: true,
        wrapText: true,
        cellRenderer: ControlHistoryStatusTableInitiatorCell
    },
    {
        headerName: 'Старый статус',
        flex: 5,
        field: 'oldStatus',
        autoHeight: true,
        wrapText: true,
        cellRenderer: ControlHistoryStatusTableOldStatusCell,
    },
    {
        headerName: 'Новый статус',
        flex: 5,
        field: 'newStatus',
        autoHeight: true,
        wrapText: true,
        cellRenderer: ControlHistoryStatusTableNewStatusCell,
    },
    {
        headerName: 'Ответственные',
        flex: 12,
        field: 'responsible',
        autoHeight: true,
        wrapText: true,
        cellRenderer: ControlHistoryStatusTableResponsibleCell,
        cellRendererParams: ({ data }: ICellRendererParams<IStatusHistoryInfo>) => data
    },
    {
        headerName: 'Создан',
        flex: 6,
        field: 'created_at',
        autoHeight: true,
        wrapText: true,
        cellRenderer: ControlHistoryStatusTableDataCell
    },
    {
        headerName: 'Изменен',
        flex: 6,
        field: 'updated_at',
        autoHeight: true,
        wrapText: true,
        cellRenderer: ControlHistoryStatusTableDataCell
    },
]

const useHistoryStatusProjectPresenter = (): IReturnUseHistoryStatusProjectPresenter => {
    const sidebar = useSidebar()
    const refTable = useRef<AgGridReact>(null)
    const [idRow, setIdRow] = useState('')
    const [metadataHistoryStatusProject, setMetadataHistoryStatusProject] = useState<IStatusHistoryInfo>()
    const [isEmpty, setIsEmpty] = useState(false)
    const { projectSlug } = useParams()
    const { mutateAsync: getStatusHistoryTableRowData } = useMutateProjectStatusHistory()

    const handleSetMetaDataListData = (data: IStatusHistoryInfo): void => {
        setMetadataHistoryStatusProject({
            id: data.id ?? '',
            initiator: data.initiator ?? '',
            old_status: data.old_status ?? '',
            new_status: data.new_status ?? '',
            users: data.users ?? [],
            created_at: data.created_at ?? '',
            updated_at: data.updated_at ?? '',
            project_status_id: data.project_status_id ?? '',
            is_success: data.is_success ?? null
        })
    }

    const handleRowClick = ({ data }: Partial<RowClickedEvent>): void => {
        // eslint-disable-next-line
        const id = data?.id ?? ''
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        setIdRow(id)
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        handleSetMetaDataListData(data ?? {})
        sidebar.handleOnOpen()()
    }

    const serverSideDatasource: IServerSideDatasource = {
        getRows: async (params: IServerSideGetRowsParams): Promise<void> => {
            if (params.request.endRow === undefined) {
                return
            }

            const currentPage = params.request.endRow / LIMIT - 1

            await getStatusHistoryTableRowData({
                id: projectSlug,
                limit: LIMIT,
                offset: currentPage,
            }).then((res) => {
                console.log(res)
            })

            const response = await getStatusHistoryTableRowData({
                id: projectSlug,
                limit: LIMIT,
                offset: currentPage,
            })

            params.success({ rowData: response.body, rowCount: response.total })

            if (response.total === 0) {
                setIsEmpty(true)
            } else {
                setIsEmpty(false)
            }
        }
    }

    const onUpdateHistoryData = (): void => {
        refTable.current?.api?.onFilterChanged()
    }

    const gridOptions: GridOptions = {
        columnDefs: columns,
        defaultColDef: { ...DEFAULT_COL_DEF, sortable: false },
        serverSideDatasource: serverSideDatasource,
        rowModelType: 'serverSide',
        cacheBlockSize: LIMIT,
        onRowClicked: handleRowClick,
    }

    return {
        idRow,
        refTable,
        sidebar,
        gridOptions,
        metadataHistoryStatusProject,
        isEmpty,
        onUpdateHistoryData
    }
}

export default useHistoryStatusProjectPresenter
