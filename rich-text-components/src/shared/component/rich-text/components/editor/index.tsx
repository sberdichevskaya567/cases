import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { $createParagraphNode, $createTextNode, $getRoot, EditorState, LexicalEditor, TextNode } from 'lexical';
import { FocusEvent, useEffect, useMemo, useRef } from 'react';

import { $generateHtmlFromNodes } from '@lexical/html';

import { FloatingToolbarPlugin } from '../plugin';

import { EditorEditableController, registerCustomDecorations } from '@/shared/component/rich-text';
import { formatToTextConversion, htmlToLexicalNodes } from '@/shared/utils';

interface IEditor {
    value: string;
    onChange?: (value: string) => void;
    onBlur?: (event: FocusEvent<HTMLDivElement, HTMLElement>) => void;
    editable?: boolean;
    languageId?: string;
    showToolbar?: boolean;
}

const Editor = ({ value, onChange, onBlur, editable = true, languageId, showToolbar = true }: IEditor) => {
    const editorRef = useRef<LexicalEditor | null>(null);
    const prevValueRef = useRef<string | null>(null);

    const editorConfig = useMemo(
        () => ({
            namespace: 'RichTextInput',
            nodes: [TextNode],
            theme: {
                text: {
                    bold: 'font-bold',
                    italic: 'italic',
                    underline: 'underline',
                    strikethrough: 'line-through'
                }
            },
            onError(error: Error) {
                throw error;
            },
            editorState: (editorInstance: LexicalEditor) => {
                editorRef.current = editorInstance;
                if (!value) {
                    editorInstance.update(() => {
                        const root = $getRoot();
                        if (!root.getFirstChild()) root.append($createParagraphNode());
                    });
                }
            }
        }),
        [value]
    );

    useEffect(() => {
        const editor = editorRef.current;
        if (editor && value) {
            if (prevValueRef.current === value) return;
            prevValueRef.current = value ?? '';

            if (!value) {
                editor.update(() => {
                    const root = $getRoot();
                    root.clear();
                    root.append($createParagraphNode());
                });
                return;
            }

            editor.update(() => {
                const currentJSON = JSON.stringify(editor.getEditorState().toJSON());
                const { text, json } = formatToTextConversion(value);
                const root = $getRoot();
                root.clear();

                if (value.includes('<') && value.includes('>')) {
                    const nodes = htmlToLexicalNodes(value, root);
                    root.append(...nodes);
                } else if (json && JSON.stringify(json) !== currentJSON) {
                    try {
                        const parsed = editor.parseEditorState(json);
                        editor.setEditorState(parsed);
                        return;
                    } catch (e) {
                        console.error(e);
                    }
                } else if (text) {
                    const paragraph = $createParagraphNode();
                    paragraph.append($createTextNode(text));
                    root.append(paragraph);
                }
            });
        }
    }, [value]);

    useEffect(() => {
        if (editorRef.current) {
            const editor = editorRef.current;
            return registerCustomDecorations(editor);
        }
    }, []);

    return (
        <LexicalComposer initialConfig={editorConfig}>
            <div className="relative">
                <EditorEditableController editable={editable} />
                <RichTextPlugin
                    contentEditable={<ContentEditable style={{ outline: 'none' }} onBlur={onBlur} />}
                    ErrorBoundary={LexicalErrorBoundary}
                />
                <OnChangePlugin
                    onChange={(editorState: EditorState, editor: LexicalEditor) => {
                        editorRef.current = editor;
                        editorState?.read(() => {
                            const html = $generateHtmlFromNodes(editor);
                            prevValueRef.current = html;
                            onChange?.(html);
                        });
                    }}
                />
                {editable && showToolbar && <FloatingToolbarPlugin languageId={languageId} />}
            </div>
        </LexicalComposer>
    );
};

export { Editor };
