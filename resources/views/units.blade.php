@extends('layouts.app')
@section('title', 'Units')

@section('page-header')
    <div class="container-fluid">
        <div class="row g-2 align-items-center">
            <div class="col">
                <div class="page-pretitle">Overview</div>
                <h2 class="page-title">
                    Units
                </h2>
            </div>
            <div class="col-auto ms-auto d-print-none">
                <div class="btn-list">
                    <a href="#" class="btn btn-primary btn-5 d-none d-sm-inline-block" data-bs-toggle="modal"
                        data-bs-target="#createUnitModal">
                        <i class="ti ti-plus icon"></i>
                        New Unit
                    </a>
                    <a href="#" class="btn btn-primary btn-6 d-sm-none btn-icon" data-bs-toggle="modal"
                        data-bs-target="#createUnitModal" aria-label="Create new report">
                        <i class="ti ti-plus icon"></i>
                    </a>
                </div>
            </div>
        </div>
    </div>
@endsection
@section('content')
    <div class="col-12">
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Units List</h3>
            </div>
            <dov class="table">
                <table class="table card-table">
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Unit Name</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="unitsTable">
                        <tr>
                            <td colspan="5" class="text-center">Loading units...</td>
                        </tr>
                    </tbody>
                </table>
            </dov>
        </div>
    </div>
    <div class="modal modal-blur fade" id="createUnitModal" tabindex="-1" role="dialog" aria-hidden="true">
        <div class="modal-dialog modal-3 modal-dialog-centered" role="document">
            <div class="modal-content">
                <form id="createUnitForm">
                    @csrf
                    <div class="modal-header">
                        <h5 class="modal-title">Modal title</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        @include('partials.unit-form')
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn me-auto" data-bs-dismiss="modal">Close</button>
                        <button type="submit" class="btn btn-primary">Save</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    @vite('resources/js/units.js')
@endsection
