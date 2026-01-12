import { FormProvider } from 'react-hook-form';

import { useTranslation } from 'react-i18next';

import { EModalKeys } from '@/shared/enum/modal';

import type { ReactNode } from 'react';

import { useModal } from '@/shared/utils';
import { BaseModal } from '@/shared/component/modal';
import { ControlledTextField } from '@/shared/component/input';
import { useCancelSubscriptionPresenter } from '@/entities/subscription';

const MODAL_KEY = EModalKeys.CANCEL_SUBSCRIPTION;

const CanselSubscriptionModal = (): ReactNode => {
    const { isModalOpen, closeModal } = useModal(MODAL_KEY);

    const { form, handleSubmit } = useCancelSubscriptionPresenter();
    const { t } = useTranslation();

    return (
        <BaseModal
            title={t('modal.subscription.title_subscription_cancel')}
            isOpen={isModalOpen}
            handleClose={closeModal}
            handleSuccess={handleSubmit}
            closeButtonText={t('modal.button.exit')}
            successButtonText={t('modal.button.subscription_cancel_button')}
            isDangerSuccess>
            <FormProvider {...form}>
                <div className="column gap-8">
                    <p className="text-text-secondary text-sm">
                        {t('modal.subscription.subscription_cancel_info')}
                        <br />
                        <br />
                        {t('modal.subscription.subscription_cancel_reason')}
                    </p>
                    <ControlledTextField name="cancellation_reason" placeholder={t('components.input.comment')} />
                </div>
            </FormProvider>
        </BaseModal>
    );
};

export default CanselSubscriptionModal;
