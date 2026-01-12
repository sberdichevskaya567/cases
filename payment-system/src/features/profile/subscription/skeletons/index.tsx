import { Skeleton } from '@/shared/component/skeleton';

const SubscriptionSkeleton = () => {
    return (
        <div className="flex flex-col gap-4 *:rounded-2xl">
            <Skeleton className="h-[156px]" />
            <Skeleton className="h-[202px]" />
        </div>
    );
};

export { SubscriptionSkeleton };
