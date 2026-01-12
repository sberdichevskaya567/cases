import { $getSelection, $isRangeSelection, LexicalEditor } from 'lexical';

import { $patchStyleText } from '@lexical/selection';

import clsx from 'clsx';

import { useTranslation } from 'react-i18next';

import { IPopupProps } from '@/shared/interface/pop-up';

import { EPopupPosition } from '@/shared/enum/pop-up';

import { Popup } from '@/shared/component/pop-up';

type ISizeContextMenuProps = IPopupProps & {
    editor: LexicalEditor;
    currentValue: string | null;
};

export const SizeContextMenu = ({ editor, currentValue, ...other }: ISizeContextMenuProps) => {
    const { t } = useTranslation();
    if (!other.isOpen) return null;

    const items: { id: number; name: string; value: string }[] = [
        { id: 0, name: t('components.rich_text.size_large'), value: '20px' },
        { id: 1, name: t('components.rich_text.size_medium'), value: '18px' },
        { id: 2, name: t('components.rich_text.size_normal'), value: '16px' }
    ];

    const applyFontSize = (fontSize: string) => {
        editor.update(() => {
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
                $patchStyleText(selection, { 'font-size': fontSize });
            }
        });
        other.onClose();
    };

    return (
        <Popup
            anchorRef={other.anchorRef}
            isOpen={other.isOpen}
            onClose={other.onClose}
            position={EPopupPosition.BOTTOM_START}>
            <div className="border-border-input-primary shadow-context-menu flex w-[180px] flex-col gap-1 rounded bg-white p-1">
                {items.map((item) => {
                    const isSelected = item.value === currentValue && currentValue !== '16px';
                    return (
                        <div
                            key={`${item.id}_${item.name}`}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                                applyFontSize(item.value);
                            }}
                            className={clsx(
                                'text-text-secondary flex cursor-pointer rounded px-2 py-[7px]',
                                'hover:bg-bg-blue-secondary-hovered hover:text-text-selected',
                                isSelected && 'bg-bg-blue-secondary-hovered text-text-selected'
                            )}>
                            {item.name}
                        </div>
                    );
                })}
            </div>
        </Popup>
    );
};
