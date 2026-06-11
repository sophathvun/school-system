@extends('layouts.app')
@section('title', 'Products')

@section('page-header')
    <div class="container-fluid">
        <div class="row g-2 align-items-center">
            <div class="col">
                <div class="page-pretitle">Overview</div>
                <h2 class="page-title">
                    Products
                </h2>
            </div>
            <div class="col-auto ms-auto d-print-none">
                <div class="btn-list">
                    <button id="btnNewUnit" class="btn btn-primary btn-5 d-none d-sm-inline-block">
                        <i class="ti ti-plus icon"></i>
                        New Product
                    </button>
                    <button id="btnNewUnitMobile" class="btn btn-primary btn-6 d-sm-none btn-icon">
                        <i class="ti ti-plus icon"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>
@endsection
@section('content')
    <div class="col-12">
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Product Lists</h3>
            </div>
            <div class="card-body border-bottom py-3">
                <div class="d-flex">
                    <div class="text-secondary">
                        Show
                        <div class="mx-2 d-inline-block">
                            <select class="form-control form-control-sm" name="units-per-page" id="units-per-page">
                                <option value="10">10</option>
                                <option value="20">20</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                            </select>
                        </div>
                        entries
                    </div>
                    <div class="ms-auto text-secondary">
                        Search:
                        <div class="ms-2 d-inline-block">
                            <input type="text" id="units-search" class="form-control form-control-sm"
                                aria-label="Search invoice">
                        </div>
                    </div>
                </div>
            </div>
            <div class="table-responsive table-vcenter text-nowrap">
                <table class="table card-table">
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Product Code</th>
                            <th>Product Name</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Unit</th>
                            <th>Cost Price</th>
                            <th>Selling Price</th>
                            <th>Stock Quantity</th>
                            <th>Reorder Level</th>
                            <th>Image</th>
                            <th>Status</th>
                            <th class="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody id="productsTable">
                        <tr>
                            <td colspan="5" class="text-center">Loading products...</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div class="card-footer">
                <div class="row g-2 justify-content-center justify-content-sm-between">
                    <div class="col-auto d-flex align-items-center" id="product-pageInfor-container">
                        <p class="m-0 text-secondary">Showing <strong>1 to 8</strong> of <strong>16 entries</strong></p>
                    </div>
                    <div class="col-auto" id="products-pagination-container">

                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="modal modal-blur fade" id="productModal" tabindex="-1" role="dialog" aria-hidden="true">
        <div class="modal-dialog modal-3 modal-dialog-centered modal-xl" role="document">
            <div class="modal-content">
                <form id="productForm">
                    @csrf
                    <div class="modal-header">
                        <h5 class="modal-title" id="modalTitle">Create Product</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        @include('partials.product-form')
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn me-auto" data-bs-dismiss="modal">Close</button>
                        <button type="submit" id="submitBtn" class="btn btn-primary">Save</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    @vite('resources/js/products.js')
@endsection
