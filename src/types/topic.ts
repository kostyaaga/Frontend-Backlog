type Topic = {
    title: string;
    completed: boolean;
    id: string;
}

type NewTopic = Pick<Topic, 'title' | 'completed'>

type TopicFilter = 'all' | 'active' | 'completed';
