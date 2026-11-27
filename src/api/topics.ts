import type {NewTopic, Topic} from '../types/topic'

const topicsUrl = import.meta.env.VITE_TOPICS_URL

export async function getTopics(): Promise<Topic[]> {
    const response = await fetch(topicsUrl)

    if(!response.ok){
        throw new Error("Не удалось загрузить список темы")
    }

    return response.json()
}

export async function createTopic(data: NewTopic): Promise<Topic>{
    const response = await fetch(topicsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })

    if(!response.ok){
        throw new Error('Ошибка отправки формы')
    }

    return response.json()
}

export async function updateTopic(topic: Topic): Promise<Topic>{
    const response = await fetch(`${topicsUrl}/${topic.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: topic.title, completed: topic.completed })
    })

    if(!response.ok){
        throw new Error('Ошибка обновления топика')
    }

    return response.json()
}

export async function deleteTopic(topicId: string): Promise<Topic>{
    const response = await fetch(`${topicsUrl}/${topicId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })

    if(!response.ok){
        throw new Error('Ошибка удаления')
    }

    return response.json()
}