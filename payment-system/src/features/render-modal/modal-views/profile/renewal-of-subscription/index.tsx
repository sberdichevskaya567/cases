import { useTranslation } from 'react-i18next';

import { EModalKeys, EModalSize } from '@/shared/enum/modal';

import { BaseModal } from '@/shared/component/modal';
import { useModal } from '@/shared/utils';
import { useRenewSubscriptionPresenter } from '@/entities/subscription';

const MODAL_KEY = EModalKeys.RENEWAL_OF_SUBSCRIPTION;

const RenewalOfSubscriptionModal = () => {
    const { isModalOpen, closeModal } = useModal(MODAL_KEY);
    const { mutateAsync } = useRenewSubscriptionPresenter();
    const { t } = useTranslation();

    const handleSubmit = () => {
        void mutateAsync();
        closeModal();
    };

    return (
        <BaseModal
            size={EModalSize.BASE}
    title={t('modal.subscription.subscription_renewal')}
    isOpen={isModalOpen}
    handleClose={closeModal}
    handleSuccess={handleSubmit}
    closeButtonText={t('modal.button.close')}
    successButtonText={t('modal.button.confirm')}>
    <p className="text-text-secondary text-sm">{t('modal.subscription.subscription_renewal_info')}</p>
    </BaseModal>
);
};

export default RenewalOfSubscriptionModal;
