# 📅 예약 시스템

사용자가 쉽게 예약을 할 수 있고, 관리자가 예약을 관리할 수 있는 웹 기반 예약 시스템입니다.

## ✨ 주요 기능

### 사용자 기능
- 📅 **캘린더 기반 날짜 선택**: 직관적인 캘린더 인터페이스로 날짜 선택
- ⏰ **시간대 선택**: 1시간 간격으로 시간대 선택 (9시~18시)
- 👤 **사용자 정보 입력**: 이름(필수), 생년월일(선택) 입력
- 🔒 **중복 예약 방지**: 이미 예약된 시간대는 선택 불가
- ⏳ **실시간 처리 상태**: 예약 처리 중 로딩 상태 표시
- ✅ **예약 완료 알림**: 예약 성공 시 토스트 알림

### 관리자 기능
- 📊 **예약 현황 대시보드**: 전체/대기중/확인됨/거절됨 필터링
- ✅ **예약 승인/거절**: 대기중인 예약에 대한 승인 또는 거절 처리
- 🗑️ **예약 삭제**: 불필요한 예약 삭제 기능
- 📋 **상세 정보 표시**: 예약자 정보, 예약 시간, 처리 상태 등
- 🔔 **상태 변경 알림**: 예약 상태 변경 시 알림

## 🚀 시작하기

### 필수 요구사항
- Node.js (v14 이상)
- npm 또는 yarn

### 설치 및 실행

1. **프로젝트 클론**
```bash
git clone <repository-url>
cd booking-system
```

2. **의존성 설치**
```bash
npm install
```

3. **개발 서버 실행**
```bash
npm start
```

4. **브라우저에서 확인**
```
http://localhost:3000
```

## 🛠️ 사용된 기술

- **Frontend**: React.js
- **Styling**: Styled Components
- **Calendar**: React Calendar
- **Date Handling**: date-fns
- **Notifications**: React Toastify
- **State Management**: React Hooks (useState, useEffect)

## 📱 주요 컴포넌트

### BookingForm
- 캘린더를 통한 날짜 선택
- 시간대 선택 (1시간 간격)
- 사용자 정보 입력 폼
- 예약 제출 및 처리

### AdminPanel
- 예약 목록 표시
- 상태별 필터링
- 예약 승인/거절/삭제 기능
- 상세 정보 표시

## 🎨 디자인 특징

- **모던한 UI/UX**: 그라데이션 배경과 카드 기반 레이아웃
- **반응형 디자인**: 모바일과 데스크톱 모두 지원
- **직관적인 인터페이스**: 사용하기 쉬운 캘린더와 시간 선택
- **상태별 색상 구분**: 예약 상태에 따른 시각적 구분
- **부드러운 애니메이션**: 사용자 경험 향상을 위한 전환 효과

## 📊 데이터 구조

```javascript
{
  id: number,
  name: string,
  birthDate: string | null,
  date: string, // YYYY-MM-DD
  time: string, // HH:mm
  datetime: string, // ISO string
  status: 'pending' | 'confirmed' | 'rejected',
  createdAt: string, // ISO string
  updatedAt: string | null // ISO string
}
```

## 🔧 커스터마이징

### 시간대 설정 변경
`BookingForm.js`의 `generateTimeSlots` 함수에서 시간대를 수정할 수 있습니다:

```javascript
const startHour = 9;  // 시작 시간
const endHour = 18;   // 종료 시간
```

### 스타일 커스터마이징
`styled-components`를 사용하여 각 컴포넌트의 스타일을 쉽게 수정할 수 있습니다.

## 📝 향후 개선 사항

- [ ] 백엔드 API 연동
- [ ] 이메일 알림 기능
- [ ] 예약 수정 기능
- [ ] 예약 취소 기능
- [ ] 다중 관리자 지원
- [ ] 예약 통계 및 분석
- [ ] 다국어 지원

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해 주세요.
