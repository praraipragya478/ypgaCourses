<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\InvoiceResource;
use App\Models\Invoice;
use Illuminate\Http\Request;

class InvoiceController extends Controller
{
    public function index(Request $request)
    {
        $invoices = Invoice::whereHas('order', function ($q) use ($request) {
            $q->where('user_id', $request->user()->id);
        })
            ->orderByDesc('created_at')
            ->paginate(15);

        return InvoiceResource::collection($invoices);
    }

    public function show(Request $request, Invoice $invoice)
    {
        $invoice->load('order');
        abort_unless($invoice->order && $invoice->order->user_id === $request->user()->id, 404);

        return new InvoiceResource($invoice);
    }

    public function store(Request $request)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function update(Request $request, Invoice $invoice)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }

    public function destroy(Request $request, Invoice $invoice)
    {
        return response()->json(['message' => 'Not implemented'], 501);
    }
}
