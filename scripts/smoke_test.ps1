try {
  Invoke-WebRequest 'http://localhost:3000/portal' -UseBasicParsing -OutFile 'D:\Temp\portal.html'
  Write-Output 'FRONTEND_OK'
} catch {
  Write-Output 'FRONTEND_FAIL'
  $_ | Out-String | Write-Output
}

$body = @{ phone_number = 'admin'; password = 'admin_password' } | ConvertTo-Json
$login = Invoke-RestMethod -Method Post -Uri 'http://localhost:5000/api/auth/login' -ContentType 'application/json' -Body $body
$login | ConvertTo-Json -Depth 5 | Out-File 'D:\Temp\login.json' -Encoding utf8
Write-Output 'LOGIN_OK'
$token = $login.token
Write-Output ("TOKEN_LEN:{0}" -f $token.Length)

$users = Invoke-RestMethod -Uri 'http://localhost:5000/api/auth/users' -Headers @{ Authorization = 'Bearer ' + $token }
$users | ConvertTo-Json -Depth 5 | Out-File 'D:\Temp\users.json' -Encoding utf8
Write-Output 'USERS_OK'

Invoke-WebRequest -Uri 'http://localhost:5000/api/auth/role-changes/export' -Headers @{ Authorization = 'Bearer ' + $token } -OutFile 'D:\Temp\role_changes.csv' -UseBasicParsing
Write-Output 'CSV_OK'
Get-Content 'D:\Temp\login.json' -Raw
Get-Content 'D:\Temp\users.json' -Raw
if (Test-Path 'D:\Temp\role_changes.csv') { Get-Content 'D:\Temp\role_changes.csv' -TotalCount 20 } else { Write-Output 'CSV_MISSING' }
