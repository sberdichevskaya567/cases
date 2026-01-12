import { useTranslation } from 'react-i18next';

import { ControlledTextField } from '@/shared/component/input';

const PromoComponent = () => {
    const { t } = useTranslation();

    return (
        <div className="mt-4 flex flex-col gap-2">
            <h4>{t('subscription.promo_code_use')}</h4>
            <ControlledTextField name="promocode" placeholder={t('components.input.promocode')} />
        </div>
    );
};

export { PromoComponent };
