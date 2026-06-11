<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Unit extends Model
{
    protected $table = 'tb_units';
    protected $fillable = [
        'unit_name',
        'description',
        'status',
    ];

    public function products()
    {
        return $this->hasMany(Product::class, 'unit_id');
    }
}
