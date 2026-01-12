import { useForm } from 'react-hook-form';

import { enqueueSnackbar } from 'notistack';

import { useTranslation } from 'react-i18next';

import { EModalKeys } from '@/shared/enum/modal';

import { useCanselSubscriptionCase } from '@/entities/subscription/use-case';
import { formatDate, joiResolverLocalization, useModal } from '@/shared/utils';
import { CanselSubscriptionSchema } from '@/entities/subscription/schema';
import { ICancelSubscriptionPort, useGetActiveSubscriptionPresenter } from '@/entities/subscription';

const MODAL_KEY = EModalKeys.CANCEL_SUBSCRIPTION;

const useCancelSubscriptionPresenter = () => {
    const form = useForm<ICancelSubscriptionPort>({ resolver: joiResolverLocalization(CanselSubscriptionSchema) });
    const { t } = useTranslation();

    const { data } = useGetActiveSubscriptionPresenter();
    const onSuccess = () => {
        enqueueSnackbar(
            t('notifications.subscription.subscription_cancelled', {
                date: formatDate(new Date(data?.expiration_date as string))
            }),
            { variant: 'success' }
        );
    };

    const { mutateAsync } = useCanselSubscriptionCase({ onSuccess: onSuccess });
    const { closeModal } = useModal();

    const handleSubmit = form.handleSubmit(async (data): Promise<void> => {
        await mutateAsync(data);
        closeModal(MODAL_KEY);
    });

    return {
        form,
        handleSubmit
    };
};

export { useCancelSubscriptionPresenter };
