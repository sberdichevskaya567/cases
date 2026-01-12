import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useEffect } from 'react';

interface IEditorEditableControllerProps {
    editable: boolean;
}

export const EditorEditableController = ({ editable }: IEditorEditableControllerProps) => {
    const [editor] = useLexicalComposerContext();

    useEffect(() => {
        editor.setEditable(editable);
    }, [editable, editor]);

    return null;
};
