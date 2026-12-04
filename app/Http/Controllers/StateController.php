<?php

namespace App\Http\Controllers;

use App\Models\FiscalYear;
use Illuminate\Http\Request;

class StateController extends Controller
{
    public function years()
    {
        return response()->json(
            FiscalYear::orderByDesc('tahun')->get(['tahun', 'closed', 'updated_at'])
        );
    }

    public function show(int $year)
    {
        $row = FiscalYear::where('tahun', $year)->first();
        abort_unless($row, 404);

        // data disimpan sebagai teks JSON apa adanya agar struktur tidak berubah saat dibaca ulang
        return response($row->data, 200, ['Content-Type' => 'application/json']);
    }

    public function save(Request $request, int $year)
    {
        $raw = $request->getContent();
        $data = json_decode($raw);
        if (strlen($raw) < 2 || !is_object($data)) {
            return response()->json(['error' => 'Data tidak valid'], 422);
        }

        $closed = isset($data->yc) && (string) $data->yc === (string) $year;
        FiscalYear::updateOrCreate(['tahun' => $year], ['data' => $raw, 'closed' => $closed]);

        return response()->noContent();
    }
}
