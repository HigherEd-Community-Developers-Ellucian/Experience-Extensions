export type ChapterRoute = {
    slug: string;
    title: string;
};

export function getChapterPath(basePath: string, chapter: ChapterRoute): string {
    const normalizedBase = basePath.endsWith('/')
        ? basePath.slice(0, -1)
        : basePath;

    return `${normalizedBase}/chapters/${chapter.slug}`;
}

export function findChapterBySlug(chapters: ChapterRoute[], slug: string): ChapterRoute | null {
    return chapters.find((chapter) => chapter.slug === slug) ?? null;
}
