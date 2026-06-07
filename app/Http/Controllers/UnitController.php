<?php

namespace App\Http\Controllers;

use App\Models\Unit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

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
        // validate request data
        $validator = Validator::make($request->all(), [
            'unit_name' => ['required', 'string', 'max:20', 'unique:tb_units,unit_name'],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => $validator->errors(),
            ]);
        }

        $data = $validator->validated();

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

    // update unit
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'unit_name' => ['required', 'string', 'max:20', 'unique:tb_units,unit_name,' . $id],
            'description' => ['nullable', 'string'],
            'status' => ['required', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors(),
            ], 422);
        }

        $unit = Unit::findOrFail($id);
        $data = $validator->validated();

        $unit->update($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Unit updated successfully',
        ]);
    }

    // delete unit
    public function delete($id)
    {
        $unit = Unit::findOrFail($id);
        $unit->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Unit deleted successfully',
        ]);
    }
}
