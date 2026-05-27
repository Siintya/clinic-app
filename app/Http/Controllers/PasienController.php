<?php

namespace App\Http\Controllers;

use App\Models\Pasien;
use App\Http\Resources\PasienResource;
use Illuminate\Http\Request;
use Inertia\Inertia;


class PasienController extends Controller
{
    public function index()
    {
        $perPage = request()->query('perPage', 25);
        $query = Pasien::query();

        $query->orderBy('nama_lengkap','desc');
        $pasiens = PasienResource::collection($query->paginate($perPage));

        return Inertia::render('pasien/Index', [
            'pasiens' => $pasiens
        ]);
    }
}
