$k = 'HKCU:\Software\Policies\Google\Chrome'
New-Item -Path $k -Force | Out-Null
Set-ItemProperty -Path $k -Name DnsOverHttpsMode -Value 'secure'
Set-ItemProperty -Path $k -Name DnsOverHttpsTemplates -Value 'https://dns.google/dns-query{?dns}'
Get-ItemProperty $k | Select-Object DnsOverHttpsMode, DnsOverHttpsTemplates
