import { FieldPath, FieldValues } from 'react-hook-form';

import { IBaseInputProps } from '@/shared/component/input';

interface IRichTextProps extends Omit<IBaseInputProps<HTMLDivElement>, 'onChange'> {
    onChange?: (value: string) => void;
    richTextClassName?: string;
    collapseContentRowsCount?: number;
    languageId: string;
    showToolbar?: boolean;

    isRequired?: boolean;
    isDisplayError?: boolean;
    isAlwaysOpen?: boolean;
}

interface IControlledRichTextProps<T extends FieldValues = FieldValues>
    extends Omit<IRichTextProps, 'value' | 'onChange' | 'name'> {
    label?: string;
    name: FieldPath<T>;
    languageId: string;
    showToolbar?: boolean;
}
export type { IRichTextProps, IControlledRichTextProps };
