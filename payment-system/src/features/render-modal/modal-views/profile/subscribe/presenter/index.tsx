import { ReactNode, useMemo, useRef } from 'react';

import { useTranslation } from 'react-i18next';

import { EPaymentMethod } from '@/shared/enum/tariffs';

import { usePopup } from '@/shared/utils';

const useTariffCurrencyPresenter = () => {
    const { t } = useTranslation();
    const TARIFF_CURRENCY: { label: ReactNode; value: EPaymentMethod }[] = useMemo(
        () => [
            {
                label: (
                    <div className="hover:text-text-selected text-text-secendary flex gap-2">
                    <p className="text-sm">EUR </p>
                        <div className="border-text-secendary h-6 border-r" />
                <p className="text-sm">{t('subscription.currency_euro')}</p>
    </div>
),
    value: EPaymentMethod.PADDLE
},
    {
        label: (
            <div className="hover:text-text-selected text-text-secendary flex gap-2">
            <p className="text-sm">{t('subscription.currency_rub_short')}</p>
    <div className="border-text-secendary h-6 border-r" />
    <p className="text-sm">{t('subscription.currency_rub_full')}</p>
    </div>
    ),
        value: EPaymentMethod.TBUSINESS
    }
],
    []
);

    const { isOpen, handleClose, handleToggleVisibility } = usePopup();

    const ref = useRef<HTMLDivElement>(null);

    return { TARIFF_CURRENCY, isOpen, ref, handleToggleVisibility, handleClose };
};

export { useTariffCurrencyPresenter };
