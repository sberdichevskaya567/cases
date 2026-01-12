import { useGetActiveSubscriptionCase } from '@/entities/subscription/use-case';

const useGetActiveSubscriptionPresenter = () => {
    const { data, refetch } = useGetActiveSubscriptionCase();

    return { data, refetch };
};

export { useGetActiveSubscriptionPresenter };
