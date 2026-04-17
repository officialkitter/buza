# Comprehensive Frontend and Backend Test Suite
$ErrorActionPreference = 'Continue'
$results = @()

function Test-Endpoint {
    param([string]$Name, [string]$Uri, [hashtable]$Headers, [string]$Method = 'Get')
    try {
        $params = @{
            Uri = $Uri
            UseBasicParsing = $true
            Method = $Method
        }
        if ($Headers) { $params['Headers'] = $Headers }
        
        $resp = Invoke-WebRequest @params
        $results += @{ Test = $Name; Status = 'PASS'; Code = $resp.StatusCode; Time = Get-Date }
        Write-Host "[PASS] $Name - HTTP $($resp.StatusCode)" -ForegroundColor Green
    } catch {
        $results += @{ Test = $Name; Status = 'FAIL'; Error = $_.Exception.Message; Time = Get-Date }
        Write-Host "[FAIL] $Name - $($_.Exception.Message)" -ForegroundColor Red
    }
}

function Test-API {
    param([string]$Name, [string]$Uri, [hashtable]$Headers, [string]$Body)
    try {
        $params = @{
            Uri = $Uri
            UseBasicParsing = $true
            Method = 'Post'
            ContentType = 'application/json'
        }
        if ($Headers) { $params['Headers'] = $Headers }
        if ($Body) { $params['Body'] = $Body }
        
        $resp = Invoke-RestMethod @params
        $results += @{ Test = $Name; Status = 'PASS'; Success = $resp.success; Time = Get-Date }
        Write-Host "[PASS] $Name - Success: $($resp.success)" -ForegroundColor Green
        return $resp
    } catch {
        $results += @{ Test = $Name; Status = 'FAIL'; Error = $_.Exception.Message; Time = Get-Date }
        Write-Host "[FAIL] $Name - $($_.Exception.Message)" -ForegroundColor Red
        return $null
    }
}

Write-Host "`n=== BACKEND TESTS ===" -ForegroundColor Cyan

# Backend Health
Test-Endpoint -Name 'Backend Health' -Uri 'http://localhost:5000/health'

# Auth Endpoints
$loginBody = @{ phone_number = 'admin'; password = 'admin_password' } | ConvertTo-Json
$login = Test-API -Name 'Admin Login' -Uri 'http://localhost:5000/api/auth/login' -Body $loginBody
$token = if ($login) { $login.token } else { $null }

if ($token) {
    $headers = @{ Authorization = 'Bearer ' + $token }
    
    Test-Endpoint -Name 'Get Users List' -Uri 'http://localhost:5000/api/auth/users' -Headers $headers
    Test-Endpoint -Name 'Get Role Changes' -Uri 'http://localhost:5000/api/auth/role-changes' -Headers $headers
    Test-Endpoint -Name 'Export Role Changes CSV' -Uri 'http://localhost:5000/api/auth/role-changes/export' -Headers $headers
    Test-Endpoint -Name 'Get User Profile' -Uri 'http://localhost:5000/api/auth/profile' -Headers $headers
}

# Vendors
Test-Endpoint -Name 'Get Vendors' -Uri 'http://localhost:5000/api/vendors'

# Menu
Test-Endpoint -Name 'Get Menu' -Uri 'http://localhost:5000/api/menu'

# Orders
Test-Endpoint -Name 'Get Orders' -Uri 'http://localhost:5000/api/orders'

# Promotions
Test-Endpoint -Name 'Get Promotions' -Uri 'http://localhost:5000/api/promotions'

Write-Host "`n=== FRONTEND TESTS ===" -ForegroundColor Cyan

# Frontend Pages (test via root + routing)
$frontendTests = @(
    @{ Name = 'Frontend Root'; Path = '' }
    @{ Name = 'Home Page'; Path = '/' }
    @{ Name = 'About Page'; Path = '/about' }
    @{ Name = 'Menu Page'; Path = '/menu' }
    @{ Name = 'Vendors Page'; Path = '/vendors' }
    @{ Name = 'Contact Page'; Path = '/contact' }
    @{ Name = 'Cart Page'; Path = '/cart' }
    @{ Name = 'Admin Login'; Path = '/admin-login' }
    @{ Name = 'Portal (CMS)'; Path = '/portal' }
)

foreach ($test in $frontendTests) {
    Test-Endpoint -Name $test.Name -Uri ("http://localhost:3000" + $test.Path)
}

Write-Host "`n=== TEST SUMMARY ===" -ForegroundColor Yellow
$passed = @($results | Where-Object { $_.Status -eq 'PASS' }).Count
$failed = @($results | Where-Object { $_.Status -eq 'FAIL' }).Count
Write-Host "Passed: $passed" -ForegroundColor Green
Write-Host "Failed: $failed" -ForegroundColor Red
Write-Host "Total: $($results.Count)"

if ($failed -gt 0) {
    Write-Host "`n=== FAILURES ===" -ForegroundColor Red
    $results | Where-Object { $_.Status -eq 'FAIL' } | ForEach-Object {
        Write-Host "$($_.Test): $($_.Error)" -ForegroundColor Red
    }
}

$results | ConvertTo-Json -Depth 5 | Out-File 'D:\Temp\test_results.json' -Encoding utf8
Write-Host "`nResults saved to D:\Temp\test_results.json" -ForegroundColor Cyan
