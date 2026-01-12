import { $getSelection, $isRangeSelection, LexicalEditor } from 'lexical';

import clsx from 'clsx';

import { $patchStyleText } from '@lexical/selection';

import { IPopupProps } from '@/shared/interface/pop-up';

import { EPopupPosition } from '@/shared/enum/pop-up';

import { Popup } from '@/shared/component/pop-up';
import { COLOR_BG, COLOR_TEXT } from '@/shared/component/rich-text';

type ISizeContextMenuProps = IPopupProps & {
    type: 'text' | 'bg';
    editor: LexicalEditor;
    currentValue: string | null;
};

export const ColorContextMenu = ({ editor, type, currentValue, ...other }: ISizeContextMenuProps) => {
    const applyColorToSelection = (color: string) => {
        editor.update(() => {
            const selection = $getSelection();
            if ($isRangeSelection(selection)) {
                if (type === 'text') {
                    $patchStyleText(selection, { color: color });
                } else {
                    const bgColor = color === COLOR_BG[COLOR_BG.length - 1] ? null : color;
                    $patchStyleText(selection, { 'background-color': bgColor });
                }
            }
        });
        other.onClose();
    };

    const colors = type === 'text' ? COLOR_TEXT : COLOR_BG;

    return (
        <Popup
            anchorRef={other.anchorRef}
            isOpen={other.isOpen}
            onClose={other.onClose}
            position={EPopupPosition.BOTTOM_START}>
            <div className="border-border-input-primary shadow-context-menu grid grid-cols-5 gap-3 rounded bg-white p-3">
                {colors.map((color, index) => {
                    const isSelected = currentValue === color;
                    return (
                        <div key={color} className="relative flex h-8 w-8 items-center justify-center">
                            <div
                                onClick={() => applyColorToSelection(color ?? null)}
                                onMouseDown={(e) => e.preventDefault()}
                                className={clsx(
                                    'h-8 w-8 cursor-pointer rounded-full',
                                    'hover:border-border-blue hover:border-[4px]',
                                    isSelected && 'border-border-blue border-[4px]',
                                    type === 'bg' && index === COLOR_BG.length - 1 && 'border-border-disabled border'
                                )}
                                style={{ backgroundColor: color ?? '#FFFFFF' }}
                            />

                            {type === 'bg' && index === COLOR_BG.length - 1 && (
                                <div className="pointer-events-none absolute inset-0">
                                    <div className="bg-border-disabled absolute top-1/2 left-0 h-[1px] w-full origin-center -rotate-45" />
                                    <div className="bg-border-disabled absolute top-1/2 left-0 h-[1px] w-full origin-center rotate-45" />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </Popup>
    );
};
