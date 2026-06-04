<?php

namespace App\Http\Controllers;

use App\Models\Unit;
use Illuminate\Http\Request;

class UnitController extends Controller
{
    // return view for units page
    public function index()
    {
        return view('units');
    }

    // create new unit
    public function store(Request $request)
    {
        $data = $request->validate([
            'unit_name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|boolean',
        ]);

        Unit::create($data);
        return response()->json([
            'status' => 'success',
            'message' => 'Unit created successfully',
        ]);
    }

    // fetch all units
    public function fetchData()
    {
        $units = Unit::all();
        return response()->json($units);
    }
}
