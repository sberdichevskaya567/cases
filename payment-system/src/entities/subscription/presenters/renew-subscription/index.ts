import { useRenewSubscriptionCase } from '@/entities/subscription/use-case';

const useRenewSubscriptionPresenter = () => {
    const { mutateAsync } = useRenewSubscriptionCase();

    return {
        mutateAsync
    };
};

export { useRenewSubscriptionPresenter };
