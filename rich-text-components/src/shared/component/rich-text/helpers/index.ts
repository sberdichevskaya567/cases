import { $getSelection, $isRangeSelection, $isTextNode, createCommand, LexicalCommand, LexicalEditor } from 'lexical';
import { $patchStyleText } from '@lexical/selection';

const TOGGLE_UNDERLINE_COMMAND: LexicalCommand<void> = createCommand<void>();
const TOGGLE_STRIKETHROUGH_COMMAND: LexicalCommand<void> = createCommand<void>();

const toggleDecoration = (editor: LexicalEditor, type: 'underline' | 'line-through') => {
    editor.update(() => {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;

        let appliedEverywhere = true;

        selection.getNodes().forEach((node) => {
            if ($isTextNode(node)) {
                const style = node.getStyle() || '';
                const textDecMatch = style.match(/text-decoration\s*:\s*([^;]+)/);
                const decorations = textDecMatch ? textDecMatch[1].split(/\s+/).filter(Boolean) : [];

                if (!decorations.includes(type)) {
                    appliedEverywhere = false;
                }
            }
        });

        $patchStyleText(selection, {
            'text-decoration': (currentStyleValue: string | null) => {
                const decorations = (currentStyleValue || '').split(/\s+/).filter(Boolean);
                const has = decorations.includes(type);

                if (appliedEverywhere) {
                    const next = decorations.filter((d) => d !== type);
                    return next.length ? next.join(' ') : '';
                } else {
                    if (has) return decorations.join(' ');
                    return [...decorations, type].join(' ');
                }
            }
        });
    });
};

const registerCustomDecorations = (editor: LexicalEditor) => {
    editor.registerCommand(
        TOGGLE_UNDERLINE_COMMAND,
        () => {
            toggleDecoration(editor, 'underline');
            return true;
        },
        0
    );

    editor.registerCommand(
        TOGGLE_STRIKETHROUGH_COMMAND,
        () => {
            toggleDecoration(editor, 'line-through');
            return true;
        },
        0
    );
};

export { TOGGLE_UNDERLINE_COMMAND, TOGGLE_STRIKETHROUGH_COMMAND, toggleDecoration, registerCustomDecorations };
