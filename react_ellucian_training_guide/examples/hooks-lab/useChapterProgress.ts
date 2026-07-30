import { useMemo } from 'react';

type ChapterProgressInput = {
    id: string;
    title: string;
    complete: boolean;
};

export function useChapterProgress(chapters: ChapterProgressInput[]) {
    return useMemo(() => {
        const completedCount = chapters.filter((chapter) => chapter.complete).length;
        const totalCount = chapters.length;
        const percentComplete = totalCount === 0
            ? 0
            : Math.round((completedCount / totalCount) * 100);
        const incompleteChapters = chapters.filter((chapter) => !chapter.complete);

        return {
            completedCount,
            totalCount,
            percentComplete,
            incompleteChapters
        };
    }, [chapters]);
}
