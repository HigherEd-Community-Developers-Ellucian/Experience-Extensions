import { useState } from 'react';

type Chapter = {
    id: string;
    title: string;
    durationMinutes: number;
    complete: boolean;
};

type TrainingChapterListProps = {
    chapters: Chapter[];
};

export function TrainingChapterList({ chapters }: TrainingChapterListProps) {
    const [showIncompleteOnly, setShowIncompleteOnly] = useState(false);
    const visibleChapters = showIncompleteOnly
        ? chapters.filter((chapter) => !chapter.complete)
        : chapters;

    return (
        <section aria-labelledby="chapter-list-title">
            <h2 id="chapter-list-title">Training chapters</h2>
            <label>
                <input
                    checked={showIncompleteOnly}
                    onChange={(event) => setShowIncompleteOnly(event.target.checked)}
                    type="checkbox"
                />
                Show incomplete chapters only
            </label>
            {visibleChapters.length === 0 ? (
                <p>All chapters are complete.</p>
            ) : (
                <ol>
                    {visibleChapters.map((chapter) => (
                        <li key={chapter.id}>
                            <span>{chapter.title}</span>
                            <span>{chapter.durationMinutes} minutes</span>
                            <span>{chapter.complete ? 'Complete' : 'Not complete'}</span>
                        </li>
                    ))}
                </ol>
            )}
        </section>
    );
}
