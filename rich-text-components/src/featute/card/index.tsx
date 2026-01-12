import { ActionButtons } from '../actions';

import { ITranslationInWordInitialForm } from '@/entities/word';

import { ControlledRichTextInput } from '@/shared/component/rich-text';

interface IInputLangItemProps {
    translation: ITranslationInWordInitialForm;
    translationIndex: number;
    wordIndex: number;
    langName: string;
    isError: boolean;
    getLangName: (id: string) => string;
}

export const CardComponent = ({
                                         translation,
                                         translationIndex,
                                         wordIndex,
                                         isError,
                                         langName,
                                     }: IInputLangItemProps) => {
    const isNotEmpty = !translation.translation.trim();

    return (
        <div className="bg-bg-compact-lang-input grid gap-2 rounded-2xl p-3 *:[&_svg]:cursor-pointer">
            <ControlledRichTextInput
                name={`words.${wordIndex}.translations.${translationIndex}.translation`}
                placeholder={langName}
                isError={isError && isNotEmpty}
                languageId={translation.language_id}
            />
        </div>
    );
};
