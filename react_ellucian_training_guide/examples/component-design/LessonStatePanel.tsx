type LessonState =
    | { status: 'loading' }
    | { status: 'empty' }
    | { status: 'error'; message: string }
    | { status: 'success'; lessons: Array<{ id: string; title: string }> };

type LessonStatePanelProps = {
    state: LessonState;
};

export function LessonStatePanel({ state }: LessonStatePanelProps) {
    if (state.status === 'loading') {
        return <p>Loading lessons...</p>;
    }

    if (state.status === 'empty') {
        return <p>No lessons are assigned.</p>;
    }

    if (state.status === 'error') {
        return <p role="alert">{state.message}</p>;
    }

    return (
        <ol>
            {state.lessons.map((lesson) => (
                <li key={lesson.id}>{lesson.title}</li>
            ))}
        </ol>
    );
}
