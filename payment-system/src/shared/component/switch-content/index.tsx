import clsx from 'clsx';
import { ReactNode, useMemo, useState } from 'react';

interface ISwitchContentComponentProps {
    nameOfFirstContent: string;
    nameOfTheSecondContent: string;

    firstContentComponent: ReactNode;
    secondContentComponent: ReactNode;
}

const SwitchContentComponent = ({ ...props }: ISwitchContentComponentProps) => {
    const [selectedContent, setSelectedContent] = useState(props.nameOfFirstContent);

    const handleOnClick = () => {
        if (selectedContent === props.nameOfFirstContent) {
            setSelectedContent(props.nameOfTheSecondContent);
        } else setSelectedContent(props.nameOfFirstContent);
    };

    const { firstContentClass, firstButtonClass, secondContentClass, secondButtonClass } = useMemo(() => {
        const firstText = clsx(
            'font-semibold',
            selectedContent === props.nameOfFirstContent ? 'text-text-blue' : `text-text-secondary`
        );

        const firstButton = clsx(
            `flex-1 px-[21px] py-2`,
            selectedContent === props.nameOfFirstContent && 'bg-bg-background rounded-3xl'
        );

        const secondText = clsx(
            'font-semibold',
            selectedContent === props.nameOfTheSecondContent ? 'text-text-blue' : `text-text-secondary`
        );

        const secondButton = clsx(
            `flex-1 px-[21px] py-2`,
            selectedContent === props.nameOfTheSecondContent && 'bg-bg-background rounded-3xl'
        );

        return {
            firstContentClass: firstText,
            firstButtonClass: firstButton,
            secondContentClass: secondText,
            secondButtonClass: secondButton
        };
    }, [selectedContent]);

    return (
        <div>
            <div className="flex w-[240px] rounded-3xl border-1 border-[#CCCCCC]">
                <button className={firstButtonClass} onClick={handleOnClick}>
                    <p className={firstContentClass}>{props.nameOfFirstContent}</p>
                </button>
                <button className={secondButtonClass} onClick={handleOnClick}>
                    <p className={secondContentClass}>{props.nameOfTheSecondContent}</p>
                </button>
            </div>
            {selectedContent === props.nameOfFirstContent ? props.firstContentComponent : props.secondContentComponent}
        </div>
    );
};

export default SwitchContentComponent;
