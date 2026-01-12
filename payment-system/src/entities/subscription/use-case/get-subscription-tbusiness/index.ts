import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';

import { EMutationKeys } from '@/shared/enum/mutation-keys';

import { EQueryKeys } from '@/shared/enum/query-keys';

import { getSubscriptionTbusiness, IGetSubscriptionPort, IGetSubscriptionTbusinessDto } from '@/entities/subscription';

const useSubscriptionTbusinessCase = (): UseMutationResult<
    IGetSubscriptionTbusinessDto,
    Error,
    IGetSubscriptionPort
> => {
    const execute = async (port: IGetSubscriptionPort): Promise<IGetSubscriptionTbusinessDto> => {
        return getSubscriptionTbusiness(port);
    };

    const queryClient = useQueryClient();

    const handleSuccess = () => {
        void queryClient.invalidateQueries({ queryKey: [EQueryKeys.GET_ACTIVE_SUBSCRIPTION] });
    };

    return useMutation({
        mutationFn: execute,
        onSuccess: handleSuccess,
        mutationKey: [EMutationKeys.SUBSCRIPTION_PADDLE]
    });
};

export { useSubscriptionTbusinessCase };
