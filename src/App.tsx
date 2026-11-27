import {useEffect, useState} from "react";
import type {NewTopic, Topic, TopicFilter} from './types/topic.ts'
import  TopicForm  from "./components/TopicForm.tsx";
import {getTopics, createTopic, updateTopic, deleteTopic} from "./api/topics.ts";
import  "./App.scss";

function App() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string|null>(null);
  const [filter, setFilter] = useState<TopicFilter>('all');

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

  const studiedTopics = topics.filter(topic => topic.completed).length

  const visibleTopics = topics.filter(currentTopic => {
    if(filter === 'all'){
      return true
    } else if (filter === 'active'){
      return currentTopic.completed === false
      } else {
      return currentTopic.completed === true
    }
  })


  return (
      <main className="backlog">
        <h1>Frontend Backlog</h1>
        <TopicForm onAdd={handleAddTopic} />
        <div className="topic-filters">
          <button onClick={() => setFilter('all')} aria-pressed={filter === 'all'}>Все</button>
          <button onClick={() => setFilter('active')} aria-pressed={filter === 'active'}>В работе</button>
          <button onClick={() => setFilter('completed')} aria-pressed={filter === 'completed'}>В работе</button>
        </div>
        <p>Изучено {studiedTopics} из {topics.length}</p>
        {loading ? (
            <p className="backlog-message" role="status">Загрузка…</p>
        ) : error ? (
            <p className="backlog-message backlog-error" role="alert">{error}</p>
        ) : visibleTopics.length === 0 ? (<p>В этом списке пока нет тем</p>) : (

              <ul className="topic-list">
                {visibleTopics.map((topic) => (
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
          ) }
      </main>
  )
}

export default App
