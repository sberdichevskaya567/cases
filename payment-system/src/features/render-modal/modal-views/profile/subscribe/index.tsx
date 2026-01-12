import { FormProvider } from 'react-hook-form';

import { useEffect, useMemo, useState } from 'react';

import { useTranslation } from 'react-i18next';

import { useTariffCurrencyPresenter } from './presenter';

import SubscribeModalSkeleton from '../subscribe/skeleton';

import { EModalKeys, EModalSize } from '@/shared/enum/modal';

import { EPaymentMethod } from '@/shared/enum/tariffs';

import { ELanguage } from '@/shared/enum/user-settings';

import type { ReactNode } from 'react';

import { useModal } from '@/shared/utils';
import { BaseModal } from '@/shared/component/modal';

import { useAuthStore } from '@/entities/auth';
import { useGetAllTariffByUserPresenter } from '@/entities/tariff';
import { TariffSelectionForm } from '@/features';
import { useGetSubscriptionPresenter } from '@/entities/subscription';

const MODAL_KEY = EModalKeys.SUBSCRIBE;

const SubscribeModal = (): ReactNode => {
    const { isModalOpen, closeModal } = useModal(MODAL_KEY);

    const { user } = useAuthStore();
    const { TARIFF_CURRENCY } = useTariffCurrencyPresenter();
    const systemLang = Number(user?.settings?.interface_language);
    const { t } = useTranslation();

    const defaultCurrency = useMemo(() => {
        const target = systemLang === ELanguage.RUS ? EPaymentMethod.TBUSINESS : EPaymentMethod.PADDLE;

        return TARIFF_CURRENCY.find((c) => c.value === target)!;
    }, [systemLang]);

    const [selectedCurrency, setSelectedCurrency] = useState(defaultCurrency);
    const [isCheckedPrivacyPolicy, setIsCheckedPrivacyPolicy] = useState(false);

    const { data: ratesData, isLoading } = useGetAllTariffByUserPresenter(selectedCurrency?.value as EPaymentMethod);

    const { form, handleSubmit, isSubmitting } = useGetSubscriptionPresenter({
        currency: selectedCurrency.value
    });

    useEffect(() => {
        setSelectedCurrency(defaultCurrency);
    }, [systemLang]);

    return (
        <BaseModal
            size={EModalSize.MEDIUM}
            title={t('modal.subscription.title_select_plan')}
            isOpen={isModalOpen}
            handleClose={closeModal}
            handleSuccess={handleSubmit}
            isSuccessButtonDisabled={!isCheckedPrivacyPolicy}
            isLoadingSuccess={isSubmitting}
            successButtonText={t('modal.button.subscription_cancel_button')}>
            <FormProvider {...form}>
                {isLoading ? (
                    <SubscribeModalSkeleton />
                ) : (
                    <TariffSelectionForm
                        ratesData={ratesData}
                        selectedCurrency={selectedCurrency}
                        onSelectCurrency={setSelectedCurrency}
                        isCheckedPrivacyPolicy={isCheckedPrivacyPolicy}
                        onCheckedPrivacyPolicy={setIsCheckedPrivacyPolicy}
                    />
                )}
            </FormProvider>
        </BaseModal>
    );
};

export default SubscribeModal;
