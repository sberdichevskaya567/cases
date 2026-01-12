import { useSelectOptions } from '@shared/ui/components/new-select/hook'
import { useGetProjectAllStatuses } from '@entities/cases/statuses/get/get-all-statuses/project'
import { SelectOptionStatusTemplate } from '@shared/ui/components/template'
import { renderLoaderByData } from '@shared/utils'

import type { UUIId } from '@shared/interface'
import type { IProjectStatus, IStatus } from '@shared/interface/statuses/dto'
import type { ISelectItem, ISelectProps } from '@shared/ui/components/select'

interface IUseGetStatusAllowProjectSelectPresenterReturn {
    statusOptions: ISelectItem<IStatus['id']>[]
    statusSelectProps: ISelectProps<IStatus['id']>
}

interface IUseGetStatusAllowProjectSelectPresenterProps extends UUIId {
    statusId: string | undefined
}

const useGetStatusAllowProjectSelectPresenter = ({
                                                     id, statusId
                                                 }: IUseGetStatusAllowProjectSelectPresenterProps): IUseGetStatusAllowProjectSelectPresenterReturn => {
    const {
        data: statusData,
        // eslint-disable-next-line @typescript-eslint/unbound-method
        dropdownChildren: statusDropdownChildren, onLastItemVisible: onLastStatusVisible,
    } = useSelectOptions(useGetProjectAllStatuses, { inputSearch: []}, { id })

    const statusProjectDataFormOptions: ISelectItem<IProjectStatus['id']>[] = statusData
        ? statusData.filter((el) => el !== undefined && el.id !== statusId).map((status) => ({
            label: status.name,
            value: status.projects_statuses_links_id,
            option: SelectOptionStatusTemplate(status)
        }))
        : []

    const statusSelectProps = {
        dropdownChildren: {
            afterChildren: renderLoaderByData({ data: statusData }),
            ...statusDropdownChildren,
        },
        dropdownItems: statusProjectDataFormOptions,
        onLastItemVisible: onLastStatusVisible
    }

    return { statusOptions: statusProjectDataFormOptions, statusSelectProps }
}

export default useGetStatusAllowProjectSelectPresenter
