import { ReactElement, useMemo } from 'react';

import { useFormContext } from 'react-hook-form';

import { useTranslation } from 'react-i18next';

import { ControlledRangeInput } from '@/shared/component/range-input';
import { useAuthStore } from '@/entities/auth';

const PointsComponent = () => {
    const { watch } = useFormContext();
    const { t } = useTranslation();

    const { user } = useAuthStore();
    const point = useMemo(() => user?.promo_points, [user]);
    const promoPoints = watch('promo_points');

    const rangeInputTemplate = useMemo(
        () =>
            ({ name }: { name: string }): ReactElement => {
                return point && point > 0 ? (
                    <div className="column w-full gap-1">
                        <p className="text-text-secondary">
                            {promoPoints}/{point ?? 0}
                        </p>
                        <ControlledRangeInput max={point ?? 0} min={0} step={1} name={name} />
                    </div>
                ) : (
                    <div className="bg-bg-background mt-4 rounded-2xl p-4 font-semibold">
                        {t('subscription.points_unavailable')}
                    </div>
                );
            },
        [promoPoints]
    );

    return (
        <div className="mt-4 flex flex-col gap-2">
            <h4>{t('subscription.points_use')}</h4>
            <div className="column gap-4">
                {rangeInputTemplate({
                    name: 'promo_points'
                })}
            </div>
        </div>
    );
};

export { PointsComponent };
