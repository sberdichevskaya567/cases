import { compact } from 'lodash'

import { Avatar } from '@shared/ui/components'

import { UserRoleTranslations } from '@shared/enums/user'

import type { ReactNode } from 'react'
import type { IUserTableRow } from '@shared/interface'

interface IUserDataForBlockProps {
    users: Omit<IUserTableRow, 'projects'>[]
}

const UserDataForBlock = ({ users }: IUserDataForBlockProps): ReactNode => {
    return (
        <div className="flex flex-col gap-2">
            { compact(users).map((user) => {
                    return (
                        <div className="flex items-center gap-2" key={ user.id }>
                    <Avatar className="flex-shrink-0 !w-[32px] !h-[32px]" />

                    <div className="flex flex-col text-mm">
                        <span>{ user.name }</span>

                        <span
                    className="text-text-gray"
                        >
                        { [UserRoleTranslations[user.role], user.email, user.organization]?.filter(Boolean).join(' ● ') }
                    </span>
                    </div>
                    </div>
                )
                }) }
            </div>
    )
}

export default UserDataForBlock
