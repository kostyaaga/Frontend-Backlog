import type {Topic} from '../types/topic'

const topicsUrl = import.meta.env.VITE_TOPICS_URL

export async function getTopics(): Promise<Topic[]> {
    const response = await fetch(topicsUrl)

    if(!response.ok){
        throw new Error("Не удалось загрузить список темы")
    }

    return response.json()
}