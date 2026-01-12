import { FocusEvent, forwardRef, ForwardRefRenderFunction, useEffect, useMemo, useRef } from 'react';
import clsx from 'clsx';

import { IRichTextProps } from '../interface';

import { Editor } from '@/shared/component/rich-text';

const requiredElem = <span className="text-text-error">*</span>;

const BaseRichTextRenderFunction: ForwardRefRenderFunction<HTMLDivElement, IRichTextProps> = (
    {
        errorMessage,
        placeholder,
        value,
        className,

        isError = false,
        isDisplayError = true,
        isRequired = false,

        onBlur,
        onChange,

        ...props
    },
    refForward
) => {
    const ref = useRef<HTMLDivElement>(null);

    const adjustHeight = () => {
        if (ref.current) {
            ref.current.style.height = `24px`;
            ref.current.style.height = `${ref.current.scrollHeight}px`;
        }
    };

    const handleOnBlur = (e: FocusEvent<HTMLDivElement, HTMLElement>) => {
        onBlur?.(e);
    };

    useEffect(() => {
        if (refForward) {
            if (typeof refForward === 'function') {
                refForward(ref.current);
            } else {
                refForward.current = ref.current;
            }
        }
    }, [refForward]);

    useEffect(() => {
        adjustHeight();
    });

    const placeholderElement = useMemo(() => {
        if (placeholder && !value)
            return (
                <div className="placeholder text-text-secondary pointer-events-none absolute top-[12px] left-[14px]">
                    {placeholder}

                    {isRequired && requiredElem}
                </div>
            );

        if (placeholder && value)
            return (
                <p className={clsx('absolute top-1 left-3', 'text-text-secondary text-[12px]', props.disabled && 'disabled')}>
                    {placeholder}

                    {isRequired && requiredElem}
                </p>
            );
    }, [placeholder, value, isRequired, props.disabled]);

    return (
        <div className="flex min-w-0 flex-col">
            <div className={clsx('input-placeholder relative', className)}>
                <div
                    className={clsx(
                        'border-border-input-primary text-text-primary min-h-12 cursor-pointer overflow-hidden rounded-2xl border !bg-white px-3.5 pt-3',
                        {
                            disabled: props.disabled,
                            '!border-border-error': isError,
                            'pt-4.5': placeholder && value
                        }
                    )}>
                    <Editor
                        value={value as string}
                        onChange={onChange}
                        onBlur={handleOnBlur}
                        languageId={props.languageId}
                        showToolbar={props.showToolbar}
                    />
                    {placeholderElement}
                </div>
            </div>

            {isDisplayError && errorMessage && (
                <span className="text-text-error ml-4 text-[14px] first-letter:uppercase">{errorMessage}</span>
            )}
        </div>
    );
};

export const BaseRichTextInput = forwardRef(BaseRichTextRenderFunction);
