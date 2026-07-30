export type ChapterProgress = {
    id: string;
    title: string;
    complete: boolean;
};

export type TrainingProgressSummary = {
    completedCount: number;
    totalCount: number;
    percentComplete: number;
    incompleteChapters: ChapterProgress[];
};

export function summarizeTrainingProgress(chapters: ChapterProgress[]): TrainingProgressSummary {
    const completedCount = chapters.filter((chapter) => chapter.complete).length;
    const totalCount = chapters.length;

    return {
        completedCount,
        totalCount,
        percentComplete: totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100),
        incompleteChapters: chapters.filter((chapter) => !chapter.complete)
    };
}
