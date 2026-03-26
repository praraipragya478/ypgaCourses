<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\SubscriptionResource;
use App\Models\Subscription;
use Illuminate\Http\Request;

class SubscriptionController extends Controller
{
    public function index(Request $request)
    {
        $subscriptions = Subscription::where('user_id', $request->user()->id)
            ->orderByDesc('created_at')
            ->paginate(15);

        return SubscriptionResource::collection($subscriptions);
    }

    public function show(Request $request, Subscription $subscription)
    {
        abort_unless($subscription->user_id === $request->user()->id, 404);

        return new SubscriptionResource($subscription);
    }

    public function store(Request $request)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function update(Request $request, Subscription $subscription)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function destroy(Request $request, Subscription $subscription)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }
}
