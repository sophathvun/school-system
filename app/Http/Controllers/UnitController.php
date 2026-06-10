<?php

namespace App\Http\Controllers;

use App\Models\Unit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UnitController extends Controller
{
    // return view for units page
    public function index()
    {
        return view('units');
    }

    // fetch all units
    public function fetchData(Request $request)
    {
        $perPage = $request->query('perPage') ?? 10;
        $search = $request->query('search') ?? '';

        $units = Unit::query()
            ->when($search, function ($query) use ($search) {
                $query->where('unit_name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            })->paginate($perPage);

        return response()->json($units);
    }

    // create new unit
    public function store(Request $request)
    {
        // validate request data
        $validator = Validator::make($request->all(), [
            'unit_name' => ['required', 'string', 'max:20', 'unique:tb_units,unit_name'],
            'description' => ['required', 'string'], // required for testing
            'status' => ['required', 'boolean'],
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        Unit::create($data);
        return response()->json([
            'status' => 'success',
            'message' => 'Unit created successfully',
        ]);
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
