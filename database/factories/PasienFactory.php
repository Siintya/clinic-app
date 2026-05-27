<?php

namespace Database\Factories;

use App\Models\Pasien;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Pasien>
 */
class PasienFactory extends Factory
{
    protected $model = Pasien::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'nama_lengkap' => fake()->name(),
            'alamat' => fake()->streetAddress(),
            'nomor_telepon' => fake()->phoneNumber(),
            'jenis_kelamin' => fake()->randomElement([
                'Laki-laki',
                'Perempuan'
            ]),
            'tanggal_lahir' => fake()->date(),
            'golongan_darah' => fake()->randomElement([
                'A',
                'B',
                'AB',
                'O'
            ]),
            'pekerjaan' => fake()->jobTitle(),
            'nomor_ktp' => fake()->numerify('################'),
        ];
    }
}
