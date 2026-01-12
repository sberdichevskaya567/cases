import { enqueueSnackbar } from 'notistack';

import { useTranslation } from 'react-i18next';

import { Icon } from '@/shared/component/icon';

interface IPromotionalCodeBlockProps {
    promocode?: string;
    promo_points?: number;
}

const PromotionalCodeBlock = ({ promocode, promo_points }: IPromotionalCodeBlockProps) => {
    const { t } = useTranslation();
    const handleOnClickCopy = () => {
        navigator.clipboard.writeText(promocode as string);
        enqueueSnackbar(t('notifications.subscription.text_copied'), { variant: 'success' });
    };

    return (
        <>
            <div className="flex flex-col rounded-2xl bg-white p-4">
                <div className="flex flex-col gap-2">
                    <h4>{t('profile_page.promo_code')}</h4>
                    <div>
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between">
                                <div className="flex gap-2">
                                    <Icon
                                        source={{ category: 'base', icon: 'clip' }}
                                        scale={{ width: 20, height: 20 }}
                                        onClick={handleOnClickCopy}
                                    />
                                    <p className="text-text-selected font-semibold">{promocode}</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <h4>{t('profile_page.points_accumulated')}:</h4>
                                <p>{promo_points}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export { PromotionalCodeBlock };
