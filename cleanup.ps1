# 보안 정리 스크립트
# 이 스크립트는 민감한 정보를 Git 저장소에서 제거합니다.

Write-Host "=== 보안 정리 시작 ===" -ForegroundColor Green

# 프로젝트 폴더로 이동
Set-Location c:\ged-test-tutor

Write-Host "`n1. Git 캐시에서 모든 파일 제거 중..." -ForegroundColor Yellow
git rm -r --cached .

if ($LASTEXITCODE -ne 0) {
    Write-Host "경고: 일부 파일이 Git에 추적되지 않았을 수 있습니다." -ForegroundColor Yellow
}

Write-Host "`n2. .gitignore가 적용된 상태로 다시 파일 추가 중..." -ForegroundColor Yellow
git add .

Write-Host "`n3. 변경 사항 확인 중..." -ForegroundColor Yellow
git status

Write-Host "`n=== 다음 단계 ===" -ForegroundColor Green
Write-Host "위의 git status 결과를 확인하신 후, 다음 명령어를 실행하세요:" -ForegroundColor Cyan
Write-Host "  git commit -m 'chore: .gitignore 업데이트 및 민감 정보 제거'" -ForegroundColor White
Write-Host "  git push origin main" -ForegroundColor White

Write-Host "`n주의: 커밋 전에 git status로 제외된 파일들이 올바르게 제외되었는지 확인하세요!" -ForegroundColor Red
