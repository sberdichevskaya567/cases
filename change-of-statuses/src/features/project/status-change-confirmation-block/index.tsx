import { useEffect, useState } from 'react'

import UserDataForBlock from '@features/project/user-data-from-block'

import { EResponsibleForStatus } from '@shared/enums/responsible-for-status'

import type { ReactNode } from 'react'
import type { IUserTableRow } from '@shared/interface'

interface IStatusChangeConfirmationBlockProps {
    agreementType: EResponsibleForStatus
    users: Omit<IUserTableRow, 'projects'>[]
}

const StatusChangeConfirmationBlock = ({ agreementType, users }: IStatusChangeConfirmationBlockProps): ReactNode => {
    const [title, setTitle] = useState('')
    useEffect(() => {
        switch (agreementType) {
            case EResponsibleForStatus['От одного из представленных']:
                setTitle('Хотя бы один из ответственных должен подтвердить смену статуса')
                break
            case EResponsibleForStatus['От всех']:
                setTitle('Все ответственные должны подтвердить смену статуса')
                break
            default:
                setTitle('')
        }
    }, [agreementType])

    return (
        <div className="flex flex-col max-w-[800px] border-border-gray2 border-[1px] p-4 rounded-[6px] gap-2">
            <p className="font-medium texxt-text-light-gray2">
                { title }
            </p>

            <UserDataForBlock users={ users } />
        </div>
    )
}

export default StatusChangeConfirmationBlock
