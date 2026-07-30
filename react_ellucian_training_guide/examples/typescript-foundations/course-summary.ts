type CourseSummary = {
    id: string;
    title: string;
    term: string;
    instructorName: string | null;
    enrolledCount: number;
};

type CourseLoadResult =
    | { status: 'loading' }
    | { status: 'empty' }
    | { status: 'success'; data: CourseSummary[] }
    | { status: 'error'; message: string };

export function formatCourseLabel(course: CourseSummary): string {
    const instructor = course.instructorName ?? 'Instructor not assigned';
    return `${course.title} (${course.term}) - ${instructor}`;
}

export function summarizeCourseResult(result: CourseLoadResult): string {
    switch (result.status) {
        case 'loading':
            return 'Loading courses...';
        case 'empty':
            return 'No courses found.';
        case 'success':
            return `${result.data.length} course(s) loaded.`;
        case 'error':
            return result.message;
        default:
            return 'Unknown course state.';
    }
}
