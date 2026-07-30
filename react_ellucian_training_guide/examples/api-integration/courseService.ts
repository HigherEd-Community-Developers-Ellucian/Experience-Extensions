export type RawCourse = {
    courseId: string;
    courseTitle: string;
    instructor?: {
        displayName?: string;
    };
    enrollment?: {
        count?: number;
    };
};

export type CourseDto = {
    id: string;
    title: string;
    instructorName: string | null;
    enrolledCount: number;
};

export type ApiResult<T> =
    | { status: 'success'; data: T }
    | { status: 'empty' }
    | { status: 'error'; message: string };

type FetchJson = (url: string) => Promise<RawCourse[]>;

export function mapCourse(rawCourse: RawCourse): CourseDto {
    return {
        id: rawCourse.courseId,
        title: rawCourse.courseTitle,
        instructorName: rawCourse.instructor?.displayName ?? null,
        enrolledCount: rawCourse.enrollment?.count ?? 0
    };
}

export async function loadCourseSummaries(fetchJson: FetchJson): Promise<ApiResult<CourseDto[]>> {
    try {
        const rawCourses = await fetchJson('/api/courses');
        const courses = rawCourses.map(mapCourse);

        if (courses.length === 0) {
            return { status: 'empty' };
        }

        return { status: 'success', data: courses };
    } catch (error) {
        return {
            status: 'error',
            message: error instanceof Error ? error.message : 'Unable to load courses'
        };
    }
}
