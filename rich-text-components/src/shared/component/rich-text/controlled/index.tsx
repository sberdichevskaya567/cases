import { forwardRef, ForwardRefRenderFunction, ReactElement, useMemo } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { v4 as uuid } from 'uuid';

import { BaseRichTextInput, IControlledRichTextProps } from '@/shared/component/rich-text';

export const ControlledRichTextRenderFunction: ForwardRefRenderFunction<HTMLDivElement, IControlledRichTextProps> = (
    props,
    ref
) => {
    const { name, id: externalId, isError } = props;
    const { control } = useFormContext();

    const id = useMemo(() => {
        return externalId ?? `richText--${uuid()}`;
    }, [externalId]);

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { value, onChange }, fieldState: { error } }): ReactElement => (
                <BaseRichTextInput
                    {...props}
                    value={value as string}
                    onChange={onChange}
                    isError={isError || Boolean(error)}
                    errorMessage={error?.message || props.errorMessage}
                    id={id}
                    ref={ref}
                />
            )}
        />
    );
};

export const ControlledRichTextInput = forwardRef(ControlledRichTextRenderFunction);
