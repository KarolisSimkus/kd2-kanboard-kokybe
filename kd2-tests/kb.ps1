# KD2 pagalbinės PowerShell funkcijos. Įkelti: . .\kb.ps1

function Start-Kb {
    docker run -d --name kanboard -p 8080:80 --cpus=2 --memory=2g `
        -v kanboard_data:/var/www/app/data kanboard/kanboard:v1.2.54
}

function Save-KbSnapshot([string]$Name) {
    New-Item -ItemType Directory -Force snapshots | Out-Null
    docker stop kanboard | Out-Null
    docker cp kanboard:/var/www/app/data/db.sqlite "snapshots\$Name.sqlite"
    docker start kanboard | Out-Null
    Write-Host "Išsaugota snapshots\$Name.sqlite"
}

function Restore-KbSnapshot([string]$Name) {
    docker stop kanboard | Out-Null
    docker cp "snapshots\$Name.sqlite" kanboard:/var/www/app/data/db.sqlite
    docker start kanboard | Out-Null
    # docker cp failą sukuria root vardu; PHP (nginx naudotojas) turi galėti į jį rašyti
    docker exec kanboard chown nginx:nginx /var/www/app/data/db.sqlite
    Write-Host "Atkurta snapshots\$Name.sqlite"
}

function Get-KbInfo {
    docker ps --filter name=kanboard --format "{{.Image}}  {{.Status}}"
    docker inspect kanboard --format "CPU={{.HostConfig.NanoCpus}} RAM={{.HostConfig.Memory}}"
}
