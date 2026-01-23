// 인증 관련 유틸리티 함수

// 간단한 해시 함수 (실제 프로덕션에서는 bcrypt 등 사용 권장)
export function hashPassword(password: string): string {
  // 실제로는 더 강력한 해싱 알고리즘 사용해야 함
  // 여기서는 간단한 예시로 구현
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString();
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export function hashSecurityAnswer(answer: string): string {
  return hashPassword(answer.toLowerCase().trim());
}

export function verifySecurityAnswer(answer: string, hash: string): boolean {
  return hashSecurityAnswer(answer) === hash;
}
