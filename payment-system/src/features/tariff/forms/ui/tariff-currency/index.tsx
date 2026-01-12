import { ReactNode } from 'react';

import { useTariffCurrencyPresenter } from '../../../../render-modal/modal-views/profile/subscribe/presenter';

import { EPaymentMethod } from '@/shared/enum/tariffs';

import { Icon } from '@/shared/component/icon';
import { Popup } from '@/shared/component/pop-up';

interface IOption {
    label: ReactNode;
    value: EPaymentMethod;
}

interface ITariffCurrencyProps {
    selected?: IOption;
    onSelect: (option: IOption) => void;
}

const TariffCurrency = ({ selected, onSelect }: ITariffCurrencyProps) => {
    const { TARIFF_CURRENCY, handleClose, handleToggleVisibility, ref, isOpen } = useTariffCurrencyPresenter();

    const handleOptionClick = (option: IOption) => () => {
        handleClose();
        onSelect(option);
    };

    return (
        <div>
            <div
                ref={ref}
                className="text-text-selected item-center flex w-fit font-semibold"
                onClick={handleToggleVisibility}>
                {selected?.label}
                <Icon source={{ category: 'arrow', icon: isOpen ? 'top' : 'bottom' }} />
            </div>
            <Popup anchorRef={ref} isOpen={isOpen} onClose={handleClose}>
                <div className="shadow-dropdown flex max-h-[196px] flex-col gap-1 overflow-y-auto rounded-xl bg-white p-1">
                    {TARIFF_CURRENCY.map((option, index) => (
                        <div
                            key={index}
                            onClick={handleOptionClick(option)}
                            className="text-text-secondary hover:text-text-primary hover:bg-bg-blue-secondary-hovered min-h-[36px] cursor-default truncate rounded-lg p-2">
                            {option.label}
                        </div>
                    ))}
                </div>
            </Popup>
        </div>
    );
};

export { TariffCurrency };
