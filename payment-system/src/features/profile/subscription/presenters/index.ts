import { useMemo } from 'react';

import { useTranslation } from 'react-i18next';

import { ETariffsType } from '@/shared/enum/tariffs';

import { useAuthStore } from '@/entities/auth';
import { formatDate } from '@/shared/utils';
import { IGetActiveSubscriptionDto, useGetActiveSubscriptionPresenter } from '@/entities/subscription';
import { IUserDto } from '@/entities/user';

interface ISubscriptionPresenterReturn {
    user: IUserDto | undefined;
    activeSubscriptionData: IGetActiveSubscriptionDto | undefined;
    promocode: string | undefined;
    promo_points: number | undefined;
    autoWriteOffs: string;
    expirationDate: null | string;
    dataSubscription: { title: string } | undefined;
    status: number | undefined;
    nameTariffs: string | undefined;
}

const useSubscriptionPresenter = (): ISubscriptionPresenterReturn => {
    const { user } = useAuthStore();
    const { data } = useGetActiveSubscriptionPresenter();
    const { t } = useTranslation();

    const promocode = useMemo(() => user?.promocode, [user]);
    const promo_points = useMemo(() => user?.promo_points, [user]);
    const status = useMemo(() => data?.status, [data]);
    const nameTariffs = useMemo(() => data?.name, [data]);

    const autoWriteOffs = useMemo(
        () => (data?.status === 0 ? t('profile_page.active') : t('profile_page.active')),
        [data]
    );
    const expirationDate = useMemo(() => {
        if (!data?.expiration_date) return null;

        return formatDate(new Date(data.expiration_date));
    }, [data]);

    const dataSubscription = useMemo(() => {
        switch (status) {
            case ETariffsType.ACTIVE:
                return {
                    title: t('profile_page.subscription_active')
                };
            case ETariffsType.PAST_DUE:
                return {
                    title: t('profile_page.subscription_expired')
                };
            case ETariffsType.SCHEDULED_CANCEL:
                return {
                    title: t('profile_page.subscription_not_expired')
                };
            case ETariffsType.CANCELED:
                return {
                    title: t('profile_page.subscription_finished')
                };
            case ETariffsType.TRIALING:
                return {
                    title: t('profile_page.subscription_trial')
                };
        }
    }, [data]);

    return {
        user,
        activeSubscriptionData: data,
        promocode,
        promo_points,
        autoWriteOffs,
        expirationDate,
        dataSubscription,
        status,
        nameTariffs
    };
};

export { useSubscriptionPresenter };
