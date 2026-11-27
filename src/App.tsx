import {useEffect, useState} from "react";
import type {NewTopic, Topic} from './types/topic.ts'
import  TopicForm  from "./components/TopicForm.tsx";
import {getTopics, createTopic, updateTopic, deleteTopic} from "./api/topics.ts";
import  "./App.scss";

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

  async function handleAddTopic(data: NewTopic) {
      const createdTopic = await createTopic(data)
      setTopics(previousTopics => [...previousTopics, createdTopic])
  }

  async function handleUpdateTopic(topic: Topic, completed: boolean) {
    const updatedTopic = await updateTopic({...topic, completed})
    setTopics(previousTopics =>
        previousTopics.map(currentTopic =>
          currentTopic.id === updatedTopic.id ? updatedTopic : currentTopic
        )
    )
  }

  async function handleDeleteTopic(topicID: string) {
    const deletedTopic = await deleteTopic(topicID)
    setTopics(previousTopics =>
        previousTopics.filter(currentTopic =>
            currentTopic.id !== deletedTopic.id
        )
    )
  }

  return (
      <main className="backlog">
        <h1>Frontend Backlog</h1>
        <TopicForm onAdd={handleAddTopic} />

        {loading ? (
            <p className="backlog-message" role="status">Загрузка…</p>
        ) : error ? (
            <p className="backlog-message backlog-error" role="alert">{error}</p>
        ) : (
            <ul className="topic-list">
              {topics.map((topic) => (
                  <li className="topic" key={topic.id}>
                    <label>
                      <input
                          type="checkbox"
                          checked={topic.completed}
                          onChange={(event) => {
                            handleUpdateTopic(topic, event.currentTarget.checked);
                          }}
                      />
                      <span>{topic.title}</span>
                    </label>
                    <span className={`topic-status${topic.completed ? ' topic-status--completed' : ''}`}>
                      {topic.completed ? 'Изучено' : 'В работе'}
                    </span>
                    <button type="button" className={'topic-delete'} onClick={() => handleDeleteTopic(topic.id)} disabled={!topic.completed}>удалить</button>
                  </li>
              ))}
            </ul>
        )}
      </main>
  )
}

export default App
