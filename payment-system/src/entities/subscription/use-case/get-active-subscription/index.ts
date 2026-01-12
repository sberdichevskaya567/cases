import { useQuery, UseQueryResult } from '@tanstack/react-query';

import { EQueryKeys } from '@/shared/enum/query-keys';

import { getActiveSubscription, IGetActiveSubscriptionDto } from '@/entities/subscription';

type IUseGetAuthDevicesReturn = UseQueryResult<IGetActiveSubscriptionDto, Error>;

const useGetActiveSubscriptionCase = (): IUseGetAuthDevicesReturn => {
    const execute = async (): Promise<IGetActiveSubscriptionDto> => {
        return getActiveSubscription();
    };

    return useQuery({
        queryFn: execute,
        queryKey: [EQueryKeys.GET_ACTIVE_SUBSCRIPTION]
    });
};

export { useGetActiveSubscriptionCase };
