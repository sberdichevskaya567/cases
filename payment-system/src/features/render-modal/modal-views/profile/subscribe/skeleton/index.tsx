import { ReactNode } from 'react';

import { Skeleton } from '@/shared/component/skeleton';

const SubscribeModalSkeleton = (): ReactNode => {
    return (
        <>
            <div className="column relative gap-4">
                <div>
                    <Skeleton className="h-[48px] !w-[127px] rounded-xl" />
                </div>
                <div className="column relative flex-1 gap-4 overflow-y-auto">
                    <div className="column gap-4 *:h-[110px]">
                        <Skeleton />
                        <Skeleton />
                        <Skeleton />
                        <Skeleton />
                    </div>
                    <div className="column mt-4 gap-4 *:rounded-xl">
                        <Skeleton className="h-[36px] !w-[240px]" />
                        <Skeleton className="h-[78px]" />
                    </div>
                </div>
            </div>
            <div className="sticky bottom-0 flex bg-white pt-8">
                <Skeleton className="h-[78px] rounded-xl" />
            </div>
        </>
    );
};

export default SubscribeModalSkeleton;
