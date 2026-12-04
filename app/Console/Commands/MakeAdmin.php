<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class MakeAdmin extends Command
{
    protected $signature = 'bumdes:admin {email} {password}';

    protected $description = 'Buat atau ubah akun pengguna (admin) BUMDes';

    public function handle(): int
    {
        User::updateOrCreate(
            ['email' => $this->argument('email')],
            ['name' => 'Admin', 'password' => Hash::make($this->argument('password'))]
        );
        $this->info('Akun siap: ' . $this->argument('email'));

        return self::SUCCESS;
    }
}
