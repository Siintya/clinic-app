<?php

namespace App\Http\Controllers;

use App\Http\Requests\PasienStoreRequest;
use App\Models\Pasien;
use App\Http\Resources\PasienResource;
use Illuminate\Http\Request;
use Inertia\Inertia;


class PasienController extends Controller
{
    public function index()
    {
        $perPage = request()->query('perPage', 25);
        $search = request()->query('search', '');
        $query = Pasien::query();


        if ($search) {
            $query->where('nama_lengkap', 'LIKE', "%" .$search. "%")
                ->orWhere('nomor_pasien', 'LIKE', "%" .$search. "%")
                ->orWhere('jenis_kelamin', 'LIKE', "%" .$search. "%");
        }

        $query->orderBy('nama_lengkap','ASC');
        $pasiens = PasienResource::collection($query->paginate($perPage));

        return Inertia::render('pasien/Index', [
            'pasiens' => $pasiens
        ]);
    }

    public function store (PasienStoreRequest $request) {

    }
}
