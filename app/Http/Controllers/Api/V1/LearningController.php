<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\CourseResource;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\VideoHistory;
use Illuminate\Http\Request;

class LearningController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $courseIds = $user->enrollments()->pluck('course_id');

        $courses = $courseIds->isEmpty()
            ? collect()
            : Course::whereIn('id', $courseIds)
                ->withCount('lessons')
                ->orderBy('title')
                ->get();

        $watchedByCourse = $courseIds->isEmpty()
            ? collect()
            : VideoHistory::query()
                ->selectRaw('lessons.course_id as course_id, count(*) as watched_lessons')
                ->join('lessons', 'lessons.id', '=', 'video_histories.lesson_id')
                ->where('video_histories.user_id', $user->id)
                ->whereIn('lessons.course_id', $courseIds)
                ->groupBy('lessons.course_id')
                ->pluck('watched_lessons', 'course_id');

        $payload = $courses->map(function ($course) use ($request, $watchedByCourse) {
            $data = (new CourseResource($course))->toArray($request);

            return array_merge($data, [
                'progress' => [
                    'lessons_total' => (int) ($course->lessons_count ?? 0),
                    'lessons_watched' => (int) ($watchedByCourse[$course->id] ?? 0),
                ],
            ]);
        })->values();

        return response()->json(['courses' => $payload]);
    }

    public function show(Request $request, Course $course)
    {
        $user = $request->user();

        $isEnrolled = $user->enrollments()->where('course_id', $course->id)->exists();
        abort_unless($isEnrolled, 404);

        $course->load([
            'lessons' => function ($q) {
                $q->orderBy('position');
            },
            'assignments',
        ]);

        return new CourseResource($course);
    }

    public function lesson(Request $request, Lesson $lesson)
    {
        $user = $request->user();

        $isEnrolled = $user->enrollments()->where('course_id', $lesson->course_id)->exists();
        abort_unless($isEnrolled || $lesson->is_preview, 404);

        return response()->json([
            'lesson' => [
                'id' => $lesson->id,
                'course_id' => $lesson->course_id,
                'title' => $lesson->title,
                'description' => $lesson->description,
                'video_url' => $lesson->video_url,
                'duration_seconds' => $lesson->duration_seconds,
                'position' => $lesson->position,
                'is_preview' => (bool) $lesson->is_preview,
            ],
        ]);
    }
}
