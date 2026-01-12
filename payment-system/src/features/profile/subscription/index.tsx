import { useTranslation } from 'react-i18next';

import { PromotionalCodeBlock } from './components/promo-code';

import { SubscriptionInformation } from './components/subscription-information';

import { SubscriptionSkeleton } from './skeletons';

import { useSubscriptionPresenter } from './presenters';

import { EMainPath } from '@/shared/enum/router';

import { BackArrow } from '@/shared/component/back-arrow';

const SubscriptionComponent = () => {
    const {
        activeSubscriptionData,
        user,
        promocode,
        promo_points,
        dataSubscription,
        autoWriteOffs,
        expirationDate,
        status,
        nameTariffs
    } = useSubscriptionPresenter();
    const { t } = useTranslation();

    return (
        <div className="subscription-content-block">
            <BackArrow text={t('profile_page.subscription_and_referral')} navigateTo={EMainPath.PROFILE}>
                <div className="flex flex-col gap-4">
                    {activeSubscriptionData && user ? (
                        <>
                            <PromotionalCodeBlock promocode={promocode} promo_points={promo_points} />
                            <SubscriptionInformation
                                dataSubscription={dataSubscription}
                                autoWriteOffs={autoWriteOffs}
                                expirationDate={expirationDate}
                                status={status}
                                nameTariff={nameTariffs}
                            />
                        </>
                    ) : (
                        <SubscriptionSkeleton />
                    )}
                </div>
            </BackArrow>
        </div>
    );
};

export { SubscriptionComponent };
