import { useForm } from 'react-hook-form';

import { isAxiosError } from 'axios';

import { initializePaddle } from '@paddle/paddle-js';

import { useState } from 'react';

import { useTranslation } from 'react-i18next';

import { EPaymentMethod } from '@/shared/enum/tariffs';

import { ITariffSelectionForm, useSubscriptionPaddleCase } from '@/entities/subscription';
import { useSubscriptionTbusinessCase } from '@/entities/subscription/use-case';
import { joiResolverLocalization } from '@/shared/utils';
import { GetSubscriptionSchema } from '@/entities/subscription/schema';
import { useAuthStore } from '@/entities/auth';
import { useGetTariffByIdPresenter } from '@/entities/tariff';

interface IGetSubscriptionPresenterProps {
    currency: EPaymentMethod;
}

const VITE_PADDLE_TOKEN = import.meta.env.VITE_PADDLE_TOKEN;

const useGetSubscriptionPresenter = ({ currency }: IGetSubscriptionPresenterProps) => {
    const { mutateAsync: subscriptionTbusiness } = useSubscriptionTbusinessCase();
    const { mutateAsync: subscriptionPaddle } = useSubscriptionPaddleCase();

    const { user } = useAuthStore();

    const form = useForm<ITariffSelectionForm>({
        resolver: joiResolverLocalization(GetSubscriptionSchema(user)),
        defaultValues: { promo_points: 0 }
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const tariffId = form.watch('tariff_id');
    const { mutateAsync: tariffData } = useGetTariffByIdPresenter();
    const { t } = useTranslation();

    const watchPaddleClose = (callback: () => void) => {
        const interval = setInterval(() => {
            const iframe = document.querySelector("iframe[src*='paddle']");
            if (!iframe) {
                clearInterval(interval);
                callback();
            }
        }, 300);
    };

    const handleSubmit = form.handleSubmit(async (data): Promise<void> => {
        const formatData = {
            promocode: data.promocode,
            promo_points: data.promo_points,
            tariff_id: data.tariff_id
        };
        try {
            if (currency === EPaymentMethod.TBUSINESS) {
                const res = await subscriptionTbusiness(formatData);
                if (res?.PaymentURL) {
                    window.location.href = res.PaymentURL;
                }
            } else {
                setIsSubmitting(true);
                const res = await subscriptionPaddle(formatData);

                const paddleInstance = await initializePaddle({
                    token: VITE_PADDLE_TOKEN,
                    environment: 'sandbox',
                    pwCustomer: { id: res.customer.pd_customer_id }
                });

                if (!paddleInstance) {
                    setIsSubmitting(false);
                    return;
                }

                const tariff = await tariffData(tariffId);

                watchPaddleClose(() => {
                    setIsSubmitting(false);
                });

                await paddleInstance.Checkout.open({
                    items: [{ priceId: tariff.pd_price_id, quantity: 1 }],
                    discountCode: data.promocode ?? null,
                    customData: {
                        user_id: res.customer.user_id,
                        tariff_id: tariff.id,
                        duration: tariff.duration,
                        used_points: data.promo_points
                    },
                    settings: {
                        successUrl: window.location.href
                    }
                });
            }
        } catch (error) {
            if (isAxiosError(error)) {
                const message = error?.response?.data.type;

                if (message === 'not_found') {
                    form.setError('promocode', {
                        message: t('validation.subscription.promo_not_found')
                    });
                    return;
                }

                if (message === 'not_allowed' || message === 'lock') {
                    form.setError('promocode', {
                        message: t('validation.subscription.tariff_not_available_for_referral')
                    });
                    return;
                }

                if (message === 'Limit') {
                    form.setError('promo_points', {
                        message: t('validation.subscription.points_must_be_less_than_price')
                    });
                    return;
                }
            }
        }
    });
    return { handleSubmit, form, isSubmitting };
};

export { useGetSubscriptionPresenter };
