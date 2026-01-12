import { LexicalEditor } from 'lexical';

import { createPortal } from 'react-dom';

import { forwardRef, useRef, useState } from 'react';

import { Icon } from '@/shared/component/icon';
import { ColorContextMenu, SizeContextMenu } from '@/shared/component/rich-text';

interface IFloatingToolbarProps {
    position: { top: number; left: number };
    isVisible: boolean;
    onFormat: (format: 'bold' | 'italic' | 'underline' | 'strikethrough') => void;
    editor: LexicalEditor;
    activeFormats: { bold: boolean; italic: boolean; underline: boolean; strikethrough: boolean };
    currentColor: string | null;
    currentBgColor: string | null;
    currentFontSize: string | null;
    onNavigateToContext: () => void;
}

export const FloatingToolbar = forwardRef<HTMLDivElement, IFloatingToolbarProps>(
    (
        {
            position,
            isVisible,
            onFormat,
            editor,
            activeFormats,
            currentColor,
            currentBgColor,
            currentFontSize,
            onNavigateToContext
        }: IFloatingToolbarProps,
        ref
    ) => {
        const [isOpenSizeMenu, setIsOpenSizeMenu] = useState(false);
        const [isOpenTextColorMenu, setIsOpenTextColorMenu] = useState(false);
        const [isOpenBgColorMenu, setIsOpenBgColorMenu] = useState(false);

        const sizeAnchorRef = useRef<HTMLDivElement>(null);
        const colorTextAnchorRef = useRef<HTMLDivElement>(null);
        const colorBgAnchorRef = useRef<HTMLDivElement>(null);

        if (!isVisible) return null;

        return createPortal(
            <div
                ref={ref}
                className="border-border-input-primary shadow-context-menu absolute z-100 flex gap-1 rounded bg-white p-1 transition-all"
                style={{ top: position.top, left: position.left, zIndex: 100 }}>
                <div
                    className="flex items-center"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        onFormat('bold');
                    }}>
                    <Icon
                        className={`rounded px-[14.62px] py-[13px] ${
                            activeFormats.bold
                                ? 'text-text-selected bg-bg-blue-secondary-hovered'
                                : 'text-border-disabled hover:text-text-selected hover:bg-bg-blue-secondary-hovered'
                        }`}
                        source={{ category: 'contextMenu', icon: 'bold-style' }}
                        fill="currentColor"
                    />
                </div>
                <div
                    className="flex items-center"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        onFormat('italic');
                    }}>
                    <Icon
                        className={`rounded px-[14px] py-[13px] ${
                            activeFormats.italic
                                ? 'text-text-selected bg-bg-blue-secondary-hovered'
                                : 'text-border-disabled hover:text-text-selected hover:bg-bg-blue-secondary-hovered'
                        }`}
                        source={{ category: 'contextMenu', icon: 'italic-style' }}
                        fill="currentColor"
                    />
                </div>
                <div
                    className="flex items-center"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        onFormat('underline');
                    }}>
                    <Icon
                        className={`rounded px-[14px] py-[11px] ${
                            activeFormats.underline
                                ? 'text-text-selected bg-bg-blue-secondary-hovered'
                                : 'text-border-disabled hover:text-text-selected hover:bg-bg-blue-secondary-hovered'
                        }`}
                        source={{ category: 'contextMenu', icon: 'underline-style' }}
                        fill="currentColor"
                    />
                </div>
                <div
                    className="flex items-center"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        onFormat('strikethrough');
                    }}>
                    <Icon
                        className={`rounded px-[11px] py-[12.5px] ${
                            activeFormats.strikethrough
                                ? 'text-text-selected bg-bg-blue-secondary-hovered'
                                : 'text-border-disabled hover:text-text-selected hover:bg-bg-blue-secondary-hovered'
                        }`}
                        source={{ category: 'contextMenu', icon: 'strike-style' }}
                        fill="currentColor"
                    />
                </div>
                <div
                    className="flex items-center"
                    ref={sizeAnchorRef}
                    onMouseDown={(e) => {
                        e.preventDefault();
                        setIsOpenSizeMenu((prev) => !prev);
                    }}>
                    <Icon
                        className={`rounded px-[10.5px] py-[12.5px] ${
                            isOpenSizeMenu || (currentFontSize && currentFontSize !== '16px')
                                ? 'text-text-selected bg-bg-blue-secondary-hovered'
                                : 'text-border-disabled hover:text-text-selected hover:bg-bg-blue-secondary-hovered active:text-text-selected active:bg-bg-blue-secondary-hovered'
                        } `}
                        source={{ category: 'contextMenu', icon: 'size-style' }}
                        fill="currentColor"
                    />
                </div>
                <div className="top-4">
                    <SizeContextMenu
                        anchorRef={sizeAnchorRef}
                        isOpen={isOpenSizeMenu}
                        onClose={() => {
                            setIsOpenSizeMenu(false);
                        }}
                        editor={editor}
                        currentValue={currentFontSize}
                    />
                </div>
                <div
                    className="flex items-center"
                    ref={colorTextAnchorRef}
                    onMouseDown={(e) => {
                        e.preventDefault();
                        setIsOpenTextColorMenu((prev) => !prev);
                    }}>
                    <Icon
                        className={`rounded px-[10px] py-[9.5px] ${
                            isOpenTextColorMenu || currentColor
                                ? 'text-text-selected bg-bg-blue-secondary-hovered'
                                : 'text-border-disabled hover:text-text-selected hover:bg-bg-blue-secondary-hovered active:text-text-selected active:bg-bg-blue-secondary-hovered'
                        } `}
                        source={{ category: 'contextMenu', icon: 'text-color-style' }}
                        fill="currentColor"
                    />
                </div>
                <ColorContextMenu
                    anchorRef={colorTextAnchorRef}
                    isOpen={isOpenTextColorMenu}
                    onClose={() => setIsOpenTextColorMenu(false)}
                    type="text"
                    editor={editor}
                    currentValue={currentColor}
                />
                <div
                    className="flex items-center"
                    ref={colorBgAnchorRef}
                    onMouseDown={(e) => {
                        e.preventDefault();
                        setIsOpenBgColorMenu((prev) => !prev);
                    }}>
                    <Icon
                        className={`rounded px-[10px] py-[8px] ${
                            isOpenBgColorMenu || currentBgColor
                                ? 'text-text-selected bg-bg-blue-secondary-hovered'
                                : 'text-border-disabled hover:text-text-selected hover:bg-bg-blue-secondary-hovered active:text-text-selected active:bg-bg-blue-secondary-hovered'
                        } `}
                        source={{ category: 'contextMenu', icon: 'bg-style' }}
                        fill="currentColor"
                    />
                </div>
                <ColorContextMenu
                    anchorRef={colorBgAnchorRef}
                    isOpen={isOpenBgColorMenu}
                    onClose={() => setIsOpenBgColorMenu(false)}
                    type="bg"
                    editor={editor}
                    currentValue={currentBgColor}
                />
                <div
                    className="flex items-center"
                    onMouseDown={(e) => {
                        e.preventDefault();
                        onNavigateToContext();
                    }}>
                    <Icon
                        className={`text-border-disabled hover:text-text-selected hover:bg-bg-blue-secondary-hovered active:text-text-selected active:bg-bg-blue-secondary-hovered' rounded px-[10px] py-[8px]`}
                        source={{ category: 'contextMenu', icon: 'viewing-in-context' }}
                        fill="currentColor"
                    />
                </div>
            </div>,
            document.body
        );
    }
);
