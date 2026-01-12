import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';

import { EMutationKeys } from '@/shared/enum/mutation-keys';

import { EQueryKeys } from '@/shared/enum/query-keys';

import { getSubscriptionPaddle, IGetSubscriptionPaddleDto, IGetSubscriptionPort } from '@/entities/subscription';

const useSubscriptionPaddleCase = (): UseMutationResult<IGetSubscriptionPaddleDto, Error, IGetSubscriptionPort> => {
    const execute = async (port: IGetSubscriptionPort): Promise<IGetSubscriptionPaddleDto> => {
        return getSubscriptionPaddle(port);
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

export { useSubscriptionPaddleCase };
