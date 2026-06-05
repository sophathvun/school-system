<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Categories extends Model
{
    protected $table = 'tb_categories';
    protected $fillable = [
        'category_name',
        'description',
        'status',
    ];
}
