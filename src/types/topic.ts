export type Topic = {
    title: string;
    completed: boolean;
    id: string;
}

export type NewTopic = Pick<Topic, 'title' | 'completed'>

export type TopicFilter = 'all' | 'active' | 'completed';
