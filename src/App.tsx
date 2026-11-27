import {useEffect, useState} from "react";
import type { Topic } from './types/topic.ts'
import {getTopics} from "./api/topics.ts";

function App() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|null>(null);

  useEffect(() => {
    async function loadTopic() {
      try{
        setLoading(true);
        const data = await getTopics()
        setTopics(data)
      }
      catch {
        setError('Ошибка загрузки');
      }
      finally {
        setLoading(false);
      }
    }
    loadTopic();
  }, [])

  return (
    <>
      <h1>Frontend Backlog</h1>
      {loading ?  '...Загрузка' : error ?  error : (
          <ul>{topics.map(
              (topic) => (
                  <li key={topic.id}>{topic.title} {topic.completed ? 'Изучено' : 'В работе'}</li>
              )
          )}</ul>
      )}
    </>
  )
}

export default App
