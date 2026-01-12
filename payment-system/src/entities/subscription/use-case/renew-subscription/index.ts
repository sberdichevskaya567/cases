import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';

import { EQueryKeys } from '@/shared/enum/query-keys';

import { renewSubscription } from '@/entities/subscription';

const useRenewSubscriptionCase = (): UseMutationResult<void, Error, void> => {
    const execute = () => {
        return renewSubscription();
    };

    const queryClient = useQueryClient();

    const handleSuccess = () => {
        void queryClient.invalidateQueries({ queryKey: [EQueryKeys.GET_ACTIVE_SUBSCRIPTION] });
    };

    return useMutation({
        mutationFn: execute,
        onSuccess: handleSuccess
    });
};

export { useRenewSubscriptionCase };
