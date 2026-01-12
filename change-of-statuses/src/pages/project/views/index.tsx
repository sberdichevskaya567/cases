import StatusProjectEditForm from '@features/project/forms/status-project-edit'

import { Title } from '@shared/ui/components/title'

import type { FC } from 'react'

const StatusProjectEditPage: FC = () => {
    return (
        <div className="flex flex-col gap-2">
            <Title>Изменить статус проекта</Title>

            <StatusProjectEditForm />

        </div>
    )
}

export default StatusProjectEditPage
