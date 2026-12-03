# 불량다방 不良茶房 — 1998

기존 GitHub Pages 저장소에 업로드할 수 있는 재구성 파일입니다.

## 적용된 자료
- 기존 ZIP의 외관·내부·메뉴 사진·삐삐·카세트·앨범 이미지와 효과음
- 전달된 잭슨 사장 및 매니저 프로필 사진
- 전달된 한글/한자 로고와 파비콘
- 전달된 3곡 음원 및 카세트/삐삐/출입문 효과음

## 업로드
1. 기존 저장소의 파일을 백업합니다.
2. 이 폴더 안의 파일과 `assets` 폴더를 기존 저장소 루트에 덮어씁니다.
3. GitHub Desktop에서 Commit 후 Push합니다.

## 주의: 회원/삐삐/낙서의 저장 범위
현재 기본 모드는 브라우저 `localStorage` 데모입니다. 동일 브라우저에서 만든 계정끼리만 삐삐 메시지와 낙서를 확인할 수 있습니다. 여러 방문자가 각자 다른 기기에서 실시간으로 주고받는 공개 서비스는 Supabase 프로젝트 URL/anon key 설정 및 SQL 적용이 추가로 필요합니다. GitHub Pages만으로 인증·공유 DB를 제공할 수 없습니다.

## Supabase 준비
`supabase/schema.sql`을 Supabase SQL Editor에서 실행하고, 프로젝트 URL과 anon key를 `supabase/config.example.js` 형식으로 별도 설정해야 합니다. 공개 저장소에 service_role 키나 관리자 비밀번호를 절대 올리지 마세요.

## 폰트
CSS에서 Gowun Batang, Nanum Myeongjo, Noto Serif TC, Nanum Pen Script, Pretendard를 적용하고 있습니다. 웹폰트는 Google Fonts에서 불러오므로 인터넷 연결이 필요합니다. '함렛체', '송명체', '디지털 숫자체'의 정확한 폰트 파일은 현재 제공 자료에 포함되어 있지 않아 유사 계열 대체 폰트를 지정했습니다. 해당 폰트 파일을 제공하면 로컬 임베딩으로 교체할 수 있습니다.

## 기본 관리자 데모
기본 비밀번호는 `bulyang1998`입니다. 이 로그인은 프런트엔드 시연용이며 보안 인증이 아닙니다. 실제 공개 운영 전 Supabase Auth 기반 관리자 권한으로 교체해야 합니다.
