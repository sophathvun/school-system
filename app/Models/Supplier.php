<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Supplier extends Model
{
    //
    protected $table = 'tb_supplier';

    protected $fillable = [
        'supplier_name',
        'contact_person',
        'phone',
        'address',
        'status',
    ];
}
