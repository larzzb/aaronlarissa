# Shows the app at http://localhost:8123 on this computer only, and saves GIFs the page makes into /gifs.
param([string]$Root = (Split-Path $PSScriptRoot), [int]$Port = 8123)
$site = "http://localhost:$Port"
$l = New-Object Net.HttpListener
$l.Prefixes.Add("$site/"); $l.Start()
Write-Host "serving on $Port"
$types = @{ '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css'; '.js' = 'text/javascript; charset=utf-8'; '.gif' = 'image/gif'; '.png' = 'image/png'; '.webmanifest' = 'application/manifest+json' }
while ($l.IsListening) {
  $c = $l.GetContext(); $n = $c.Request.Url.AbsolutePath.TrimStart('/'); if (!$n) { $n = 'index.html' }
  try {
    $c.Response.Headers.Add('Cache-Control', 'no-store')
    if ($c.Request.HttpMethod -eq 'POST' -and $n -match '^save-gif/([a-z0-9-]{1,48})$' -and $c.Request.Headers['Origin'] -eq $site) {
      $name = $Matches[1]; $m = New-Object IO.MemoryStream; $c.Request.InputStream.CopyTo($m); $b = $m.ToArray()
      if ($b.Length -gt 6 -and $b.Length -lt 20MB -and [Text.Encoding]::ASCII.GetString($b, 0, 6) -eq 'GIF89a') {
        $dir = Join-Path $Root 'gifs'; [void][IO.Directory]::CreateDirectory($dir); [IO.File]::WriteAllBytes((Join-Path $dir "$name.gif"), $b)
        $r = [Text.Encoding]::UTF8.GetBytes("saved gifs/$name.gif ($($b.Length) bytes)"); $c.Response.OutputStream.Write($r, 0, $r.Length)
      } else { $c.Response.StatusCode = 400 }
    } elseif ($c.Request.HttpMethod -eq 'POST' -and $n -match '^save-icon/(icon-[a-z0-9-]{1,20})$' -and $c.Request.Headers['Origin'] -eq $site) {
      $name = $Matches[1]; $m = New-Object IO.MemoryStream; $c.Request.InputStream.CopyTo($m); $b = $m.ToArray()
      if ($b.Length -gt 8 -and $b.Length -lt 2MB -and $b[0] -eq 137 -and $b[1] -eq 80) { $dir = Join-Path $Root 'icons'; [void][IO.Directory]::CreateDirectory($dir); [IO.File]::WriteAllBytes((Join-Path $dir "$name.png"), $b) } else { $c.Response.StatusCode = 400 }
    } elseif ($n -match '^((gifs|icons)/)?[a-z0-9-]+\.(html|css|js|gif|png|webmanifest)$' -and (Test-Path (Join-Path $Root $n))) {
      $b = [IO.File]::ReadAllBytes((Join-Path $Root $n)); $c.Response.ContentType = $types[[IO.Path]::GetExtension($n)]; $c.Response.OutputStream.Write($b, 0, $b.Length)
    } else { $c.Response.StatusCode = 404 }
  } catch {} finally { try { $c.Response.Close() } catch {} }
}
