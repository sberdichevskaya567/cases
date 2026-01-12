import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getSelection, $isRangeSelection, $isTextNode } from 'lexical';
import { useEffect, useRef, useState } from 'react';

import { $getSelectionStyleValueForProperty } from '@lexical/selection';

import { FloatingToolbar, TOGGLE_STRIKETHROUGH_COMMAND, TOGGLE_UNDERLINE_COMMAND } from '@/shared/component/rich-text';
import { ZERO } from '@/shared/const';
import { parseStyleString } from '@/shared/utils/parse-style-string';
import { useNavigateToContext } from '@/shared/utils/navigate-to-context';

const FLOATING_TOOLBAR_WIDTH = 370;
const PADDING_FLOATING_TOOLBAR_WIDTH = 8;

interface IFloatingToolbarPluginProps {
    languageId?: string;
}

export const FloatingToolbarPlugin = ({ languageId }: IFloatingToolbarPluginProps) => {
    const [editor] = useLexicalComposerContext();
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);
    const [activeFormats, setActiveFormats] = useState({
        bold: false,
        italic: false,
        underline: false,
        strikethrough: false
    });

    const [currentColor, setCurrentColor] = useState<string | null>(null);
    const [currentBgColor, setCurrentBgColor] = useState<string | null>(null);
    const [currentFontSize, setCurrentFontSize] = useState<string | null>(null);

    const handleChangeLedge = () => {
        const ledge = position.left + FLOATING_TOOLBAR_WIDTH - window.innerWidth + PADDING_FLOATING_TOOLBAR_WIDTH;
        if (ledge > ZERO)
            setPosition((prevState) => ({
                ...prevState,
                left: position.left - ledge - PADDING_FLOATING_TOOLBAR_WIDTH
            }));
    };

    useEffect(() => {
        const removeUpdateListener = editor.registerUpdateListener(({ editorState }) => {
            editorState.read(() => {
                const selection = $getSelection();

                if ($isRangeSelection(selection) && !selection.isCollapsed()) {
                    const domSelection = window.getSelection();
                    if (domSelection && domSelection.rangeCount > 0) {
                        const domRange = domSelection.getRangeAt(0);
                        const rect = domRange.getBoundingClientRect();

                        const ledge = rect.left + rect.width + FLOATING_TOOLBAR_WIDTH - window.innerWidth;

                        setPosition({
                            top: rect.top + 20,
                            left: rect.left + rect.width - Math.max(ledge, ZERO) - PADDING_FLOATING_TOOLBAR_WIDTH
                        });
                        setIsVisible(true);

                        const node = selection.getNodes()[0];
                        if ($isTextNode(node)) {
                            const styleStr = node.getStyle() || '';
                            const style = parseStyleString(styleStr);

                            const color = style['color'] || null;
                            const bgColor = style['background-color'] || null;
                            const fontSize = style['font-size'] || null;

                            setCurrentColor(color);
                            setCurrentBgColor(bgColor);
                            setCurrentFontSize(fontSize);
                        }

                        const textDec = $getSelectionStyleValueForProperty(selection, 'text-decoration', '');
                        const underline = textDec.includes('underline');
                        const strikethrough = textDec.includes('line-through');

                        setActiveFormats({
                            bold: selection.hasFormat('bold'),
                            italic: selection.hasFormat('italic'),
                            underline,
                            strikethrough
                        });

                        return;
                    }
                }
                setIsVisible(false);
            });
        });

        const handleSelectionChange = () => {
            const domSelection = window.getSelection();
            if (!domSelection || domSelection.isCollapsed) {
                setIsVisible(false);
            }
        };
        document.addEventListener('selectionchange', handleSelectionChange);

        return () => {
            removeUpdateListener();
            document.removeEventListener('selectionchange', handleSelectionChange);
        };
    }, [editor]);

    const applyFormat = (format: 'bold' | 'italic' | 'underline' | 'strikethrough') => {
        if (format === 'underline') {
            editor.dispatchCommand(TOGGLE_UNDERLINE_COMMAND, undefined);
        } else if (format === 'strikethrough') {
            editor.dispatchCommand(TOGGLE_STRIKETHROUGH_COMMAND, undefined);
        } else {
            editor.update(() => {
                const selection = $getSelection();
                if ($isRangeSelection(selection)) {
                    selection.formatText(format);
                }
            });
        }
    };

    useEffect(() => {
        window.addEventListener('resize', handleChangeLedge);

        return () => {
            window.removeEventListener('resize', handleChangeLedge);
        };
    }, [position, ref.current]);

    const navigateToContext = useNavigateToContext();

    const handleNavigateToContext = () => {
        editor.getEditorState().read(() => {
            const selection = $getSelection();

            if ($isRangeSelection(selection)) {
                const selectedText = selection.getTextContent().trim();

                if (selectedText.length > 0) {
                    navigateToContext(languageId as string, selectedText);
                }
            }
        });
    };

    return (
        <FloatingToolbar
            ref={ref}
            editor={editor}
            position={position}
            isVisible={isVisible}
            onFormat={applyFormat}
            activeFormats={activeFormats}
            currentColor={currentColor}
            currentBgColor={currentBgColor}
            currentFontSize={currentFontSize}
            onNavigateToContext={handleNavigateToContext}
        />
    );
};
