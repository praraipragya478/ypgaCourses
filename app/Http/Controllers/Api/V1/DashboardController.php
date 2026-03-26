<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Assignment;
use App\Models\Note;
use App\Models\Order;
use App\Models\Subscription;
use App\Models\VideoHistory;
use Carbon\Carbon;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        $user = $request->user();

        $activeSubscriptionsCount = Subscription::where('user_id', $user->id)
            ->where('status', 'active')
            ->count();

        $ordersCount = Order::where('user_id', $user->id)->count();

        $recentOrders = Order::where('user_id', $user->id)
            ->with('items')
            ->orderByDesc('created_at')
            ->limit(5)
            ->get();

        $notesCount = Note::where('user_id', $user->id)->count();

        $today = Carbon::now()->toDateString();
        $lessonsWatchedToday = VideoHistory::where('user_id', $user->id)
            ->whereDate('updated_at', $today)
            ->count();

        $courseIds = $user->enrollments()->pluck('course_id');

        $pendingAssignmentsCount = $courseIds->isEmpty()
            ? 0
            : Assignment::whereIn('course_id', $courseIds)
                ->whereDoesntHave('completions', function ($q) use ($user) {
                    $q->where('user_id', $user->id);
                })
                ->count();

        return response()->json([
            'stats' => [
                'active_subscriptions_count' => $activeSubscriptionsCount,
                'orders_count' => $ordersCount,
                'notes_count' => $notesCount,
                'lessons_watched_today' => $lessonsWatchedToday,
                'pending_assignments_count' => $pendingAssignmentsCount,
            ],
            'recent_orders' => OrderResource::collection($recentOrders),
        ]);
    }
}
