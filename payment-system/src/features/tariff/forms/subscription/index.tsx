import { ReactNode, useEffect, useMemo } from 'react';

import { reverse, sortBy } from 'lodash-es';

import { useFormContext } from 'react-hook-form';

import { useTranslation } from 'react-i18next';

import { EPaymentMethod } from '@/shared/enum/tariffs';

import { PointsComponent, PromoComponent } from '@/features';

import { TariffCurrency } from '@/features';

import { IGetAllTariffByUserDto } from '@/entities/tariff';
import { ControlledRadioButton } from '@/shared/component/radio-button';
import Chip from '@/shared/component/chip';
import SwitchContentComponent from '@/shared/component/switch-content';
import { ControlledCheckBox } from '@/shared/component/checkbox';

interface ISelectedCurrency {
    label: ReactNode;
    value: EPaymentMethod;
}

interface ITariffSelectionFormProps {
    ratesData?: IGetAllTariffByUserDto[];
    selectedCurrency?: ISelectedCurrency;
    isCheckedPrivacyPolicy: boolean;

    onSelectCurrency(value: ISelectedCurrency): void;
    onCheckedPrivacyPolicy(value: boolean): void;
}

const TariffSelectionForm = ({
                                 ratesData,
                                 selectedCurrency,
                                 onSelectCurrency,
                                 isCheckedPrivacyPolicy,
                                 onCheckedPrivacyPolicy
                             }: ITariffSelectionFormProps) => {
    const { setValue } = useFormContext();

    const sortedRates = useMemo(() => reverse(sortBy(ratesData, 'ord')), [ratesData]);
    const currency = useMemo(() => (selectedCurrency?.value === 0 ? '₽' : '€'), [selectedCurrency]);

    const { t } = useTranslation();

    useEffect(() => {
        if (sortedRates?.length) {
            setValue('tariff_id', sortedRates[0].id, { shouldValidate: true });
        }
    }, [sortedRates]);

    return (
        <>
            <div className="column relative gap-4">
                <div className="column gap-2">
                    <p className="text-text-secondary">{t('subscription.currency')}:</p>
                    <TariffCurrency selected={selectedCurrency} onSelect={onSelectCurrency} />
                </div>
                {sortedRates?.map((rate: IGetAllTariffByUserDto) => (
                    <div key={rate.id} className="bg-bg-background flex justify-between rounded-2xl p-4">
                        <div className="flex w-full gap-2">
                            <div className="flex h-fit">
                                <ControlledRadioButton name="tariff_id" value={rate.id} />
                            </div>
                            <div className="flex w-full flex-col gap-3">
                                <div className="flex w-full justify-between">
                                    <h4 className="flex">{rate.name}</h4>
                                    {rate.economy_percentage !== 0 && (
                                        <div className="flex">
                                            <Chip className="min-w-[100px]">
                                                {t('subscription.benefit')} {rate.economy_percentage}%
                                            </Chip>
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex flex-col gap-1">
                                        <div className="flex gap-2">
                                            <p className="text-text-secondary">{t('subscription.autopay')}:</p>
                                            <p className="font-semibold">{rate.duration_in_text}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <p className="text-text-secondary">{t('subscription.price')}:</p>
                                            <p className="font-semibold">
                                                {rate.cost}
                                                {currency}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                <SwitchContentComponent
                    nameOfFirstContent={t('subscription.promo_code')}
                    nameOfTheSecondContent={t('subscription.points')}
                    firstContentComponent={<PromoComponent />}
                    secondContentComponent={<PointsComponent />}
                />
            </div>
            <div className="sticky bottom-0 flex bg-white pt-8">
                <ControlledCheckBox
                    name="privacy_policy"
                    label={t('subscription.terms_agreement')}
                    onClick={() => onCheckedPrivacyPolicy(!isCheckedPrivacyPolicy)}
                />
            </div>
        </>
    );
};

export { TariffSelectionForm };
