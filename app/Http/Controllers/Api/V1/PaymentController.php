<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\PaymentResource;
use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function index(Request $request)
    {
        $payments = Payment::whereHas('order', function ($q) use ($request) {
            $q->where('user_id', $request->user()->id);
        })
            ->orderByDesc('created_at')
            ->paginate(15);

        return PaymentResource::collection($payments);
    }

    public function show(Request $request, Payment $payment)
    {
        $payment->load('order');
        abort_unless($payment->order && $payment->order->user_id === $request->user()->id, 404);

        return new PaymentResource($payment);
    }

    public function store(Request $request)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function update(Request $request, Payment $payment)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function destroy(Request $request, Payment $payment)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }
}
