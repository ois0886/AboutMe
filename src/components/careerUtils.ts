import { rich, strong, type RichText } from '../utils/richText'

type CareerEntry = {
  company: string
  role: string
  location?: string
  primaryDuty?: string
  start: string
  end?: string
  endAnnouncedOn?: string
  tasks: string[]
  summary?: RichText[]
  problemSolvings?: Array<{
    title: string
    problem: string
    solution: string
    result: string
  }>
  links?: Array<{
    label: string
    url: string
  }>
}

export const careers: CareerEntry[] = [
  {
    company: '(주)차트연구소',
    role: 'Android Developer | 모바일개발부서 | 연구원/정규직',
    location: '서울시 강서구',
    primaryDuty: '주요업무 : MTS Android UI 개발 및 고객사 유지보수 지원',
    start: '2026-02-09',
    end: '2027-01-11',
    endAnnouncedOn: '2026-12-09',
    summary: [
      rich(strong('LS증권 차트 라이브러리'), '의 키패드 결과 전달과 숫자 파싱을 보완해 연속 편집값 누락과 소수점/음수 저장 오류 해결, 이동평균선 체크 상태와 Signal 설정 및 분석도구 속성 반영 보완'),
      rich('기존 차트 엔진을 활용한 ', strong('EasyChart 화면과 지표 설정'), ' 개발, ViewModel과 LiveData로 탭 간 편집 상태를 공유하고 저장, 초기화와 재진입 시 차트와 설정 화면의 값이 일치하도록 처리'),
      rich(strong('MarketMap'), '의 깊이, 카테고리와 테두리 속성 설정 화면 개발, 깊이 전환 시 편집값을 보존하고 로딩 이벤트와 사용자 변경을 구분해 저장 및 초기화 시 엔진 속성 반영'),
      'React, Vite, SCSS로 회사와 제품 소개, 공지사항, 문의 화면을 갖춘 자사 반응형 홈페이지 개발, Sanity 기반 공지 조회와 검색 및 Google Apps Script를 통한 첨부파일 문의 접수 연동',
    ],
    // 문서의 상세 기여도 웹 포트폴리오 원천 데이터에 보관하고 화면에는 요약만 표시한다.
    tasks: [
      'LS증권 Android 차트 라이브러리에서 지표 변수 연속 편집 시 일부 변경값만 저장되는 오류를 수정했습니다. 숫자 키패드 종료 시 결과 전달 시점과 중복 전달 처리를 보완하고, 소수점과 음수 변수를 저장하도록 숫자 파싱을 수정했습니다.',
      'LS 차트의 이동평균선 체크 상태 유지와 Signal 기간 및 이평 설정, 수평선과 추세선의 가격 반영, 심볼과 도형의 속성 처리를 보완했습니다. 테마 리소스를 해석하지 못할 때 기본 색상을 적용하도록 예외 처리하고, API 사용 방법과 관심종목 3분할 차트 예제를 포함한 개발 및 샘플 매뉴얼을 작성하고 갱신했습니다.',
      'PowerGraphics의 Android 간편 차트 EasyChart에서 차트 화면과 지표 설정 기능을 개발했습니다. 기존 차트 엔진을 활용해 종목, 주기와 차트 유형 선택을 연결하고, ViewModel과 LiveData로 설정 탭의 편집 상태를 공유했습니다. 저장과 닫기, 초기화 및 재진입 시 차트와 설정 상태의 반영 흐름을 보완하고 StateFlow와 DataStore로 테마의 원본값과 편집값을 관리했습니다.',
      'PowerGraphics의 MarketMap 설정 화면을 개발했습니다. 데이터 깊이와 카테고리, 표시 옵션과 테두리 색상 및 굵기를 편집하도록 구현하고, 깊이 전환 시 편집값을 보존했습니다. 설정 저장과 초기화, 재조회 과정에서 화면 상태와 엔진 속성이 일치하도록 연결했습니다.',
      'React, Vite, SCSS로 자사 반응형 홈페이지를 개발했습니다. 회사와 제품 소개, 공지사항, 문의 화면과 공통 레이아웃을 구현하고 Sanity 기반 공지 조회와 검색, 상세 콘텐츠 및 첨부파일 문의 폼을 Google Apps Script와 연동했습니다.',
      'Alert의 감시설정 화면과 그리드 UI를 개발했습니다. 감시 대상별 조건 입력과 목록의 추가, 삭제 및 선택 상태, 한 번만 감시하는 옵션을 연결하고, 제목과 값 영역을 나눈 셀, 가로 스크롤, 병합 헤더와 빈 목록 안내를 구현했습니다. 셀 선택 표시와 롱클릭 설정 진입, 감시 조건 툴팁 및 감시 대상과 알람 결과를 구분하는 표시 마크를 추가했습니다. 그리드 갱신 중 롱클릭이 끊기지 않도록 터치 중 셀 재구성을 미루고 손을 뗀 뒤 반영했습니다. 제어 바 접기와 라이트 및 다크 테마 표시도 처리했습니다.',
      '제공된 Script API의 함수별 인자와 반환값, 호출 순서와 상수값을 개발 매뉴얼에 정리했습니다. 폼차트, 폼그래프와 관심종목 3분할 차트의 사용 예를 샘플 매뉴얼에 작성하고, API 변경에 맞춰 함수 설명과 호출 예를 갱신했습니다.',
      'LS 차트의 지표 검색에 취소 동작을 추가하고, 검색어 삭제 버튼을 눌러도 키보드가 유지되도록 터치 영역 처리를 수정했습니다. 입력란의 배경과 글자색, 수치조회창의 글자색을 테마에 맞췄습니다. 주문 수량 입력의 최솟값과 최댓값이 모두 999로 설정돼 입력값이 고정되던 오류를 수정했습니다. 이동평균선 굵기를 6보다 크게 설정해도 설정 창에서 6으로 되돌아가던 오류를 드롭다운 범위에 맞춰 수정했습니다.',
    ],
    problemSolvings: [
      {
        title: 'LS 지표 변수의 연속 편집 시 저장 누락 해결',
        problem: '여러 지표 변수를 연속으로 편집하면 처음 또는 마지막에 입력한 값만 저장되고 일부 변경값이 누락되는 문제가 있었습니다.',
        solution: '숫자 키패드 종료 시 입력 결과를 전달하는 처리를 닫기 애니메이션 완료 콜백에서 분리했습니다. 결과 전달 여부를 관리해 취소와 종료 과정에서 중복으로 전달되지 않도록 보완했습니다.',
        result: '연속 편집한 지표 변수의 변경값이 누락되던 오류를 수정했습니다.',
      },
      {
        title: 'LS 이동평균선 설정 행의 체크 상태 보존',
        problem: 'RecyclerView가 설정 행을 다시 바인딩할 때 기존 리스너가 값 설정 과정에서 실행되어, 색상 변경 시 체크 상태와 편집값이 바뀌는 문제가 있었습니다.',
        solution: '체크박스와 Spinner의 기존 리스너를 해제한 뒤 모델 상태를 적용하고 새 리스너를 연결했습니다. 색상 선택 전에 입력값을 모델에 반영하고, Signal 기간 및 이평 설정의 목록 인덱스와 엔진 파라미터 대응도 보완했습니다.',
        result: '이동평균선 색상을 바꿀 때 체크 상태와 편집값이 유지되도록 수정하고, Signal 설정값이 해당 엔진 파라미터에 반영되도록 연결했습니다.',
      },
      {
        title: 'MarketMap 깊이 전환 시 편집 상태 보존',
        problem: 'D-1/D-2마다 테두리 설정이 달라 깊이를 바꿀 때 현재 편집값과 새로 표시할 값을 구분해야 했습니다.',
        solution: '깊이를 전환하기 전에 현재 색상과 굵기를 저장하고 새 깊이의 값을 표시했습니다. 설정 로딩 중 Spinner 이벤트와 사용자 변경을 구분하고, 설정 복사본과 선택한 깊이 및 카테고리를 차트에 전달했습니다.',
        result: '깊이를 오가며 편집한 값을 유지하고 저장, 초기화 및 재조회 시 화면과 엔진 속성이 일치하도록 연결했습니다.',
      },
    ],
  },
]

const koreanDateFormatter = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' })

export function getKoreanDate() {
  return koreanDateFormatter.format(new Date())
}

export function getCareerPeriod(career: CareerEntry, asOf: string) {
  const start = career.start.replaceAll('-', '.')
  if (!career.end || (career.endAnnouncedOn && asOf < career.endAnnouncedOn)) {
    return `${start} ~ 재직 중`
  }

  const end = career.end.replaceAll('-', '.')
  return `${start} ~ ${end}${asOf <= career.end ? '(퇴사예정)' : ''}`
}

function getCareerMonths(start: Date, end: Date) {
  const years = end.getUTCFullYear() - start.getUTCFullYear()
  const months = end.getUTCMonth() - start.getUTCMonth()
  const dayAdjustment = end.getUTCDate() < start.getUTCDate() ? 1 : 0
  const totalMonths = years * 12 + months - dayAdjustment

  if (end < start) return 0

  // 완전히 경과한 개월 수만 계산하고 남은 일수는 올림하지 않는다.
  return totalMonths
}

export function getTotalCareer(entries: readonly CareerEntry[] = careers, asOf = getKoreanDate()) {
  const today = new Date(asOf)

  const totalMonths = entries.reduce((sum, career) => {
    // 종료일도 근무 기간에 포함하므로 다음 날 0시까지 계산한다.
    const end = new Date(career.end ?? asOf)
    if (career.end) end.setUTCDate(end.getUTCDate() + 1)
    return sum + getCareerMonths(new Date(career.start), end < today ? end : today)
  }, 0)

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  if (years > 0 && months > 0) return `${years}년 ${months}개월`
  if (years > 0) return `${years}년`
  if (months > 0) return `${months}개월`
  return '1개월 미만'
}
