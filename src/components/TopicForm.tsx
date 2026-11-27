import { useState} from "react";
import type {NewTopic} from "../types/topic.ts";

type TopicFormProps = {
    onAdd: (data: NewTopic) => Promise<void>;
}

export default function TopicForm({onAdd}: TopicFormProps) {
    const [title, setTitle] = useState('')
    const [error, setError] = useState<string|null>(null);
    const [isSaving, setIsSaving] = useState(false);

    return (
        <form className="topic-form" onSubmit = { async (event) => {
            event.preventDefault()
            let trimmedTitle = title.trim()
            if (!trimmedTitle) {
                return
            }
            const newTopic: NewTopic = {
                title: trimmedTitle,
                completed: false

            }

            try{
                setIsSaving(true);
                await onAdd(newTopic)
                setTitle('')
            }
            catch{
                setError("не удалось создать топик")
            }
            finally {
                setIsSaving(false);
            }

        }}>
            <label htmlFor="topic-title">Новая тема</label>
            <input
                id="topic-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.currentTarget.value)}
            />
            <button disabled={isSaving} type="submit">Добавить</button>
            {error && <p className="backlog-message backlog-error" role="alert">{error}</p>}
        </form>
    )
}
