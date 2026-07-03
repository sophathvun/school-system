<aside class="navbar navbar-vertical navbar-expand-lg" data-bs-theme="dark">
  <div class="container-fluid">
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#sidebar-menu"
      aria-controls="sidebar-menu" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="navbar-brand">
      <image src="{{ asset('school_logo/wis_logo.png') }}" alt="WESTERN" class="navbar-brand-image">
    </div>

    <div class="navbar-nav flex-row d-lg-none">
      <div class="nav-item">
        <a href="?theme=dark" class="nav-link px-0 hide-theme-dark" title="Enable dark mode" data-bs-toggle="tooltip"
          data-bs-placement="bottom">
          <i class="ti ti-moon icon"></i>
        </a>
        <a href="?theme=light" class="nav-link px-0 hide-theme-light" title="Enable light mode" data-bs-toggle="tooltip"
          data-bs-placement="bottom">
          <i class="ti ti-sun icon"></i>
        </a>
      </div>
      <div class="nav-item ms-3">
        <a href="#" class="nav-link px-0" title="Notifications" data-bs-toggle="tooltip" data-bs-placement="bottom"
          aria-label="Notifications">
          <i class="ti ti-bell icon"></i>
        </a>
      </div>
    </div>
    {{-- search sidebar --}}
    <div class="input-icon pt-lg-3">
      <span class="input-icon-addon pt-lg-3">
        <i class="ti ti-search icon"></i>
      </span>
      <input type="text" id="sidebar-search" class="form-control form-control-sm" placeholder="Search Menu"
        aria-label="Search Menu">
    </div>
    {{-- end search sidebar --}}
    <div class="sidebar-favorites mt-2 px-2">
      <div class="d-flex align-items-center mb-2">
        <i class="ti ti-star text-warning me-2"></i>
        <span class="text-muted small mb-0">Favorites</span>
      </div>
      <ul id="sidebar-favorites-list" class="list-unstyled mb-0"></ul>
      <div id="sidebar-no-favorites" class="text-muted small mb-0">Click a menu item star to add it to favorites.</div>
    </div>
    <div class="collapse navbar-collapse" id="sidebar-menu">
      <ul class="navbar-nav pt-lg-3">
        <li class="nav-item {{ request()->routeIs('dashboard') ? 'active' : '' }}">
          <a class="nav-link" href="{{ route('dashboard') }}">
            <span class="nav-link-icon d-md-none d-lg-inline-block">
              <i class="ti ti-dashboard icon"></i>
            </span>
            <span class="nav-link-title">Dashboard</span>
          </a>
        </li>
        <li class="nav-item dropdown {{ 
                request()->routeIs('academic-years.*') ||
  request()->routeIs('grades.*') ||
  request()->routeIs('classes.*') ||
  request()->routeIs('sessions.*') ||
  request()->routeIs('terms.*') ||
  request()->routeIs('school-info.*') ||
  request()->routeIs('campuses.*') ? 'active' : '' }}">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown" data-bs-auto-close="false"
            role="button" aria-expanded="true">
            <span class="nav-link-icon d-md-none d-lg-inline-block">
              <i class="ti ti-settings icon"></i>
            </span>
            <span class="nav-link-title">Settings</span>
          </a>
          <div class="dropdown-menu {{ 
                request()->routeIs('academic-years.*') ||
  request()->routeIs('grades.*') ||
  request()->routeIs('classes.*') ||
  request()->routeIs('sessions.*') ||
  request()->routeIs('terms.*') ||
  request()->routeIs('school-info.*') ||
  request()->routeIs('campuses.*') ? 'show' : '' }} ">
            <div class="dropdown-menu-columns">
              <div class="dropdown-menu-column">
                <a class="dropdown-item {{ request()->routeIs('academic-years.*') ? 'active' : '' }}"
                  href="{{ route('academic-years.index') }}">
                  <i class="ti ti-calendar me-2"></i> Academic Years
                </a>
                <a class="dropdown-item {{ request()->routeIs('grades.*') ? 'active' : '' }}"
                  href="{{ route('grades.index') }}">
                  <i class="ti ti-school me-2"></i> Grades
                </a>
                <a class="dropdown-item {{ request()->routeIs('classes.*') ? 'active' : '' }}"
                  href="{{ route('classes.index') }}">
                  <i class="ti ti-door me-2"></i> Classes
                </a>
                <a class="dropdown-item {{ request()->routeIs('sessions.*') ? 'active' : '' }}"
                  href="{{ route('sessions.index') }}">
                  <i class="ti ti-clock me-2"></i> Sessions
                </a>
                <a class="dropdown-item {{ request()->routeIs('terms.*') ? 'active' : '' }}"
                  href="{{ route('terms.index') }}">
                  <i class="ti ti-calendar-event me-2"></i> Terms/Quarters
                </a>
                <a class="dropdown-item {{ request()->routeIs('school-info.*') ? 'active' : '' }}"
                  href="{{ route('schoolInfo.index') }}">
                  <i class="ti ti-building-community me-2"></i> School Information
                </a>
                <a class="dropdown-item {{ request()->routeIs('campuses.*') ? 'active' : '' }}"
                  href="{{ route('campuses.index') }}">
                  <i class="ti ti-building me-2"></i> Campuses
                </a>
              </div>
            </div>
          </div>
        </li>
        <li class="nav-item dropdown {{ 
                  request()->routeIs('searchStudent.*') ||
  request()->routeIs('studentEnrollment.*') ||
  request()->routeIs('studentPromotion.*') ||
  request()->routeIs('studentGraduation.*') ||
  request()->routeIs('updateStudent.*') ||
  request()->routeIs('transferStudent.*') ||
  request()->routeIs('withdrawStudent.*') ? 'active' : ''
                }}">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown" data-bs-auto-close="false"
            role="button" aria-expanded="true">
            <span class="nav-link-icon d-md-none d-lg-inline-block">
              <i class="ti ti-user icon"></i>
            </span>
            <span class="nav-link-title">Students</span>
          </a>
          <div class="dropdown-menu {{ 
                  request()->routeIs('searchStudent.*') ||
  request()->routeIs('studentEnrollment.*') ||
  request()->routeIs('studentPromotion.*') ||
  request()->routeIs('studentGraduation.*') ||
  request()->routeIs('updateStudent.*') ||
  request()->routeIs('transferStudent.*') ||
  request()->routeIs('withdrawStudent.*') ? 'show' : ''
                }}">
            <div class="dropdown-menu-columns">
              <div class="dropdown-menu-column">
                <a class="dropdown-item {{ request()->routeIs('searchStudent.*') ? 'active' : '' }}"
                  href="{{ route('searchStudent.index') }}">
                  <i class="ti ti-search me-2"></i> Search Students
                </a>
                <a class="dropdown-item {{ request()->routeIs('studentEnrollment.*') ? 'active' : '' }}"
                  href="{{ route('studentEnrollment.index') }}">
                  <i class="ti ti-user-plus me-2"></i> Student Enrollment
                </a>
                <a class="dropdown-item {{ request()->routeIs('studentPromotion.*') ? 'active' : '' }}"
                  href="{{ route('studentPromotion.index') }}">
                  <i class="ti ti-arrow-up-right me-2"></i> Student Promotion
                </a>
                <a class="dropdown-item {{ request()->routeIs('studentGraduation.*') ? 'active' : '' }}"
                  href="{{ route('studentGraduation.index') }}">
                  <i class="ti ti-certificate me-2"></i> Student Graduation
                </a>
                <a class="dropdown-item {{ request()->routeIs('updateStudent.*') ? 'active' : '' }}"
                  href="{{ route('updateStudent.index') }}">
                  <i class="ti ti-edit me-2"></i> Update Student
                </a>
                <a class="dropdown-item {{ request()->routeIs('transferStudent.*') ? 'active' : '' }}"
                  href="{{ route('transferStudent.index') }}">
                  <i class="ti ti-arrows-left-right me-2"></i> Transfer Student
                </a>
                <a class="dropdown-item {{ request()->routeIs('withdrawStudent.*') ? 'active' : '' }}"
                  href="{{ route('withdrawStudent.index') }}">
                  <i class="ti ti-user-minus me-2"></i> Withdraw Student
                </a>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</aside>