import { useEffect, useRef } from 'react';

import { enqueueSnackbar } from 'notistack';

import { useTranslation } from 'react-i18next';

import { EButtonVariants } from '@/shared/enum/button';

import { EModalKeys } from '@/shared/enum/modal';

import { useModal } from '@/shared/utils';
import Button from '@/shared/component/button';
import { RenderModal } from '@/features/render-modal';
import { useGetActiveSubscriptionPresenter } from '@/entities/subscription';

const MODAL_KEY_CANCEL_SUBSCRIPTION = EModalKeys.CANCEL_SUBSCRIPTION;
const MODAL_KEY_SUBSCRIBE = EModalKeys.SUBSCRIBE;
const MODAL_KEY_RENEWAL_OF_SUBSCRIPTION = EModalKeys.RENEWAL_OF_SUBSCRIPTION;

interface ISubscriptionInformationProps {
    autoWriteOffs: string;
    expirationDate: null | string;
    dataSubscription: { title: string } | undefined;
    status: number | undefined;
    nameTariff: string | undefined;
}

const SubscriptionInformation = ({
                                     autoWriteOffs,
                                     expirationDate,
                                     dataSubscription,
                                     status,
                                     nameTariff
                                 }: ISubscriptionInformationProps) => {
    const { openModal } = useModal();
    const { t } = useTranslation();

    const hasShown = useRef(false);
    const { refetch } = useGetActiveSubscriptionPresenter();

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);

        const paymentSuccess = params.get('payment_success');

        params.delete('payment_success');

        const newQuery = params.toString();
        const newUrl = newQuery ? `${window.location.pathname}?${newQuery}` : window.location.pathname;

        window.history.replaceState({}, '', newUrl);

        if (paymentSuccess === 'true' && !hasShown.current) {
            hasShown.current = true;
            void refetch();
        }

        if (paymentSuccess === 'false' && !hasShown.current) {
            hasShown.current = true;
            enqueueSnackbar(t('notifications.subscription.subscription_error'), { variant: 'error' });
        }
    }, []);

    return (
        <>
            <div className="flex flex-col rounded-2xl bg-white p-4">
                <div className="flex flex-col gap-2">
                    <h4>{dataSubscription?.title}</h4>
                    <div className="flex flex-col gap-4">
                        <div>
                            {status === 3 ? (
                                <p>{t('profile_page.subscription_prompt')}</p>
                            ) : (
                                <div className="flex flex-col gap-2">
                                    <div className="flex gap-2">
                                        <p className="text-text-secondary">{t('profile_page.plan')}:</p>
                                        <p className="font-semibold">{nameTariff}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <p className="text-text-secondary">{t('profile_page.auto_renewal')}:</p>
                                        <p className="font-semibold">{autoWriteOffs}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <p className="text-text-secondary">{t('profile_page.expiration_date')}:</p>
                                        <p className="font-semibold">{expirationDate}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        {status === 0 ? (
                            <Button
                                text={t('components.button.cancel_subscription')}
                                variant={EButtonVariants.DANGER}
                                onClick={() => openModal(MODAL_KEY_CANCEL_SUBSCRIPTION)}
                            />
                        ) : status === 2 ? (
                            <Button
                                text={t('components.button.resume_subscription')}
                                variant={EButtonVariants.OUTLINED}
                                onClick={() => openModal(MODAL_KEY_RENEWAL_OF_SUBSCRIPTION)}
                            />
                        ) : status !== 1 ? (
                            <Button
                                text={t('components.button.purchase_subscription')}
                                variant={EButtonVariants.OUTLINED}
                                onClick={() => openModal(MODAL_KEY_SUBSCRIBE)}
                            />
                        ) : (
                            <div className="max-mobile-m:flex-col-reverse flex gap-4">
                                <div className="flex flex-1">
                                    <Button
                                        text={t('components.button.cancel_subscription')}
                                        variant={EButtonVariants.DANGER}
                                        onClick={() => openModal(MODAL_KEY_CANCEL_SUBSCRIPTION)}
                                        className="w-full"
                                    />
                                </div>
                                <div className="flex flex-1">
                                    <Button
                                        text={t('components.button.purchase_subscription')}
                                        variant={EButtonVariants.OUTLINED}
                                        onClick={() => openModal(MODAL_KEY_SUBSCRIBE)}
                                        className="w-full"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <RenderModal currentModalKey={EModalKeys.CANCEL_SUBSCRIPTION} />
            <RenderModal currentModalKey={EModalKeys.SUBSCRIBE} />
            <RenderModal currentModalKey={EModalKeys.RENEWAL_OF_SUBSCRIPTION} />
        </>
    );
};

export { SubscriptionInformation };
