<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\VideoHistoryUpsertRequest;
use App\Http\Resources\VideoHistoryResource;
use App\Models\Lesson;
use App\Models\VideoHistory;
use Carbon\Carbon;
use Illuminate\Http\Request;

class VideoHistoryController extends Controller
{
    public function index(Request $request)
    {
        $histories = VideoHistory::where('user_id', $request->user()->id)
            ->orderByDesc('updated_at')
            ->paginate(25);

        return VideoHistoryResource::collection($histories);
    }

    public function upsert(VideoHistoryUpsertRequest $request, Lesson $lesson)
    {
        $user = $request->user();

        $isEnrolled = $user->enrollments()->where('course_id', $lesson->course_id)->exists();
        abort_unless($isEnrolled || $lesson->is_preview, 403);

        $validated = $request->validated();

        $history = VideoHistory::updateOrCreate(
            ['user_id' => $user->id, 'lesson_id' => $lesson->id],
            [
                'watched_seconds' => $validated['watched_seconds'],
                'last_watched_at' => isset($validated['last_watched_at'])
                    ? Carbon::parse($validated['last_watched_at'])
                    : Carbon::now(),
            ]
        );

        return new VideoHistoryResource($history);
    }
}
