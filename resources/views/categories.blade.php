@extends('layouts.app')
@section('title', 'Categories')

@section('page-header')
    <div class="container-fluid">
        <div class="row g-2 align-items-center">
            <div class="col">
                <div class="page-pretitle">Overview</div>
                <h2 class="page-title">
                    Categories
                </h2>
            </div>
            <div class="col-auto ms-auto d-print-none">
                <div class="btn-list">
                    <a href="#" class="btn btn-primary btn-5 d-none d-sm-inline-block" data-bs-toggle="modal"
                        data-bs-target="#modal-report">
                        <i class="ti ti-plus icon"></i>
                        Create new report
                    </a>
                    <a href="#" class="btn btn-primary btn-6 d-sm-none btn-icon" data-bs-toggle="modal"
                        data-bs-target="#modal-report" aria-label="Create new report">
                        <i class="ti ti-plus icon"></i>
                    </a>
                </div>
            </div>
        </div>
    </div>
@endsection
@section('content')
    <div class="row row-cards">
        <div class="col-3">
            <div class="card placeholder-glow">
                <div class="ratio ratio-21x9 card-img-top placeholder"></div>
                <div class="card-body">
                    <div class="placeholder col-9 mb-3"></div>
                    <div class="placeholder placeholder-xs col-10"></div>
                    <div class="placeholder placeholder-xs col-11"></div>
                    <div class="mt-3">
                        <a href="#" tabindex="-1" class="btn btn-primary disabled placeholder col-4"
                            aria-hidden="true"></a>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3">
            <div class="card placeholder-glow">
                <div class="ratio ratio-21x9 card-img-top placeholder"></div>
                <div class="card-body">
                    <div class="placeholder col-9 mb-3"></div>
                    <div class="placeholder placeholder-xs col-10"></div>
                    <div class="placeholder placeholder-xs col-11"></div>
                    <div class="mt-3">
                        <a href="#" tabindex="-1" class="btn btn-primary disabled placeholder col-4"
                            aria-hidden="true"></a>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3">
            <div class="card placeholder-glow">
                <div class="ratio ratio-21x9 card-img-top placeholder"></div>
                <div class="card-body">
                    <div class="placeholder col-9 mb-3"></div>
                    <div class="placeholder placeholder-xs col-10"></div>
                    <div class="placeholder placeholder-xs col-11"></div>
                    <div class="mt-3">
                        <a href="#" tabindex="-1" class="btn btn-primary disabled placeholder col-4"
                            aria-hidden="true"></a>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-3">
            <div class="card placeholder-glow">
                <div class="ratio ratio-21x9 card-img-top placeholder"></div>
                <div class="card-body">
                    <div class="placeholder col-9 mb-3"></div>
                    <div class="placeholder placeholder-xs col-10"></div>
                    <div class="placeholder placeholder-xs col-11"></div>
                    <div class="mt-3">
                        <a href="#" tabindex="-1" class="btn btn-primary disabled placeholder col-4"
                            aria-hidden="true"></a>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-4">
            <div class="row row-cards">
                <div class="col-12">
                    <div class="card">
                        <div class="card-body">
                            <div class="row">
                                <div class="col-auto">
                                    <div class="avatar avatar-rounded placeholder"></div>
                                </div>
                                <div class="col">
                                    <div class="placeholder placeholder-xs col-9"></div>
                                    <div class="placeholder placeholder-xs col-7"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-12">
                    <div class="card">
                        <div class="card-body py-5 text-center">
                            <div>
                                <div class="avatar avatar-rounded avatar-lg placeholder mb-3"></div>
                            </div>
                            <div class="mt w-75 mx-auto">
                                <div class="placeholder col-9 mb-3"></div>
                                <div class="placeholder placeholder-xs col-10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-4">
            <div class="row row-cards">
                <div class="col-12">
                    <div class="card placeholder-glow">
                        <div class="ratio ratio-21x9 card-img-top placeholder"></div>
                        <div class="card-body">
                            <div class="placeholder col-9 mb-3"></div>
                            <div class="placeholder placeholder-xs col-10"></div>
                            <div class="placeholder placeholder-xs col-11"></div>
                            <div class="mt-3">
                                <a href="#" tabindex="-1" class="btn btn-primary disabled placeholder col-4"
                                    aria-hidden="true"></a>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-12">
                    <div class="card">
                        <div class="row g-0 align-items-center placeholder-glow">
                            <div class="col-3">
                                <div class="ratio ratio-1x1 card-img-start placeholder"></div>
                            </div>
                            <div class="col">
                                <div class="card-body">
                                    <div class="placeholder col-9 mb-3"></div>
                                    <div class="placeholder placeholder-xs col-10"></div>
                                    <div class="placeholder placeholder-xs col-11"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="col-4">
            <div class="row row-cards">
                <div class="col-12">
                    <div class="card">
                        <div class="card-body text-end placeholder-glow">
                            <div class="placeholder col-9 mb-3"></div>
                            <div class="placeholder placeholder-xs col-10"></div>
                            <div class="placeholder placeholder-xs col-12"></div>
                            <div class="placeholder placeholder-xs col-11"></div>
                            <div class="placeholder placeholder-xs col-8"></div>
                            <div class="placeholder placeholder-xs col-10"></div>
                        </div>
                    </div>
                </div>
                <div class="col-12">
                    <div class="card">
                        <ul class="list-group list-group-flush placeholder-glow">
                            <li class="list-group-item">
                                <div class="row align-items-center">
                                    <div class="col-auto">
                                        <div class="avatar avatar-rounded placeholder"></div>
                                    </div>
                                    <div class="col-7">
                                        <div class="placeholder placeholder-xs col-9"></div>
                                        <div class="placeholder placeholder-xs col-7"></div>
                                    </div>
                                    <div class="col-2 ms-auto text-end">
                                        <div class="placeholder placeholder-xs col-8"></div>
                                        <div class="placeholder placeholder-xs col-10"></div>
                                    </div>
                                </div>
                            </li>
                            <li class="list-group-item">
                                <div class="row align-items-center">
                                    <div class="col-auto">
                                        <div class="avatar avatar-rounded placeholder"></div>
                                    </div>
                                    <div class="col-7">
                                        <div class="placeholder placeholder-xs col-9"></div>
                                        <div class="placeholder placeholder-xs col-7"></div>
                                    </div>
                                    <div class="col-2 ms-auto text-end">
                                        <div class="placeholder placeholder-xs col-8"></div>
                                        <div class="placeholder placeholder-xs col-10"></div>
                                    </div>
                                </div>
                            </li>
                            <li class="list-group-item">
                                <div class="row align-items-center">
                                    <div class="col-auto">
                                        <div class="avatar avatar-rounded placeholder"></div>
                                    </div>
                                    <div class="col-7">
                                        <div class="placeholder placeholder-xs col-9"></div>
                                        <div class="placeholder placeholder-xs col-7"></div>
                                    </div>
                                    <div class="col-2 ms-auto text-end">
                                        <div class="placeholder placeholder-xs col-8"></div>
                                        <div class="placeholder placeholder-xs col-10"></div>
                                    </div>
                                </div>
                            </li>
                            <li class="list-group-item">
                                <div class="row align-items-center">
                                    <div class="col-auto">
                                        <div class="avatar avatar-rounded placeholder"></div>
                                    </div>
                                    <div class="col-7">
                                        <div class="placeholder placeholder-xs col-9"></div>
                                        <div class="placeholder placeholder-xs col-7"></div>
                                    </div>
                                    <div class="col-2 ms-auto text-end">
                                        <div class="placeholder placeholder-xs col-8"></div>
                                        <div class="placeholder placeholder-xs col-10"></div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
@endsection
