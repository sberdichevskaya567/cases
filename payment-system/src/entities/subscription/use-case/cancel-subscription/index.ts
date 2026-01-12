import { useMutation, UseMutationResult, useQueryClient } from '@tanstack/react-query';

import { ISuccessErrorHandlers } from '@/shared/interface/use-case';

import { EQueryKeys } from '@/shared/enum/query-keys';

import { cancelSubscription, ICancelSubscriptionPort } from '@/entities/subscription';

const useCanselSubscriptionCase = ({
                                       onSuccess
                                   }: ISuccessErrorHandlers): UseMutationResult<void, Error, ICancelSubscriptionPort> => {
    const execute = (port: ICancelSubscriptionPort) => {
        return cancelSubscription(port);
    };

    const queryClient = useQueryClient();

    const handleSuccess = () => {
        void queryClient.invalidateQueries({ queryKey: [EQueryKeys.GET_ACTIVE_SUBSCRIPTION] });
    };

    return useMutation({
        mutationFn: execute,
        onSuccess: () => {
            onSuccess?.();
            handleSuccess();
        }
    });
};
export { useCanselSubscriptionCase };
