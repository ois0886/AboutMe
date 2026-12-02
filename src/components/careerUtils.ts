import { rich, strong, type RichText } from '../utils/richText'

type CareerEntry = {
  company: string
  role: string
  periodLabel: string
  location?: string
  primaryDuty?: string
  start: Date
  end?: Date
  tasks: string[]
  sections: Array<{
    id: string
    title: string
    items: RichText[]
  }>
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
    periodLabel: '2026.02.09 ~ 2027.01.11 (예정)',
    start: new Date(2026, 1, 9),
    end: new Date(2027, 0, 11),
    sections: [
      {
        id: 'ls-chart',
        title: 'LS증권 투혼 차트 라이브러리 유지보수',
        items: [
          rich(strong('지표 설정 입력 오류 수정.'), ' 숫자 키패드가 닫힐 때 최종 입력값을 전달하는 방식을 수정해, 여러 지표 변수를 연달아 편집하면 일부 값이 누락되는 문제를 해결. 소수점과 음수도 저장할 수 있도록 숫자 파싱을 수정'),
          rich(strong('차트 설정 항목 추가 및 동작 개선.'), ' 봉 간격과 국내 주식용 ‘KRX 정규장만 보기’ 옵션을 추가. 이동평균선 색상 변경 시 체크 상태를 유지하도록 수정하고, Signal 기간과 이동평균 방식 설정 및 분석도구의 심볼 크기와 도형 선 속성 처리를 보완'),
          rich(strong('수치조회창 개선 및 고객사 적용 지원.'), ' 차트의 상승 및 하락 색상 설정을 수치조회창에 반영하고, 라이트 모드와 다크 모드의 배경 및 글자색을 조정. 투혼 프로젝트의 차트 UI AAR을 갱신하고 개발 매뉴얼과 샘플 매뉴얼을 업데이트'),
        ],
      },
      {
        id: 'easy-chart',
        title: 'EasyChart 간편 차트 및 지표 설정 화면 개발',
        items: [
          rich(strong('간편 차트 메인 화면 구현.'), ' 종목 선택, 현재가와 등락 표시, 일봉, 주봉, 월봉, 연봉 주기 전환과 분봉 및 틱 단위, 차트 유형 선택 UI를 개발'),
          rich(strong('상단과 하단 지표 설정 및 상세 편집 화면 구현.'), ' 지표 표시 여부, 계산 기간, 선 색상과 굵기를 사용자가 변경할 수 있도록 설정 목록과 상세 화면을 구성'),
          rich(strong('설정 편집 상태 관리.'), ' Activity 범위의 ViewModel과 LiveData로 탭 전환 중 편집값을 유지. 저장하면 변경값을 차트에 반영하고, 취소하면 편집 전 설정으로 돌아가며, 초기화하면 기본값을 차트와 설정 목록에 함께 표시하도록 처리'),
        ],
      },
      {
        id: 'alert',
        title: '알러트 감시 그리드 및 알람 관리 화면 개발',
        items: [
          rich(strong('감시 그리드와 셀 동작 구현.'), ' 시세, 지표, 분석 항목을 선택한 칼럼 구성에 맞춰 표시하고, 값만 바뀌는 갱신에서는 기존 셀을 유지한 채 표시값과 상태를 업데이트. 감시 조건 툴팁, 알람 발생 표시, 셀 롱프레스 진입을 구현'),
          rich(strong('감시 조건 설정 및 알람 관리 화면 개발.'), ' 지표와 하위선에 맞는 조건을 선택하고 감시 목록을 편집하고 저장하도록 구현. 알람 관리 화면에서 등록된 조건을 조회하거나 삭제하고, 별도 내역 화면에서 발생 기록을 확인할 수 있도록 구성'),
          rich(strong('그리드 칼럼 편집 기능 개발.'), ' 칼럼 추가, 삭제와 드래그 순서 변경을 구현하고, 저장한 칼럼 구성을 다시 불러와 그리드에 적용하도록 처리'),
        ],
      },
      {
        id: 'market-map',
        title: 'MarketMap 표시 설정 화면 개발',
        items: [
          rich(strong('카테고리와 표시 단계 설정 구현.'), ' 전체와 하위 단계(D-1, D-2)를 선택하고, 단계별 테두리와 선택 항목 강조 테두리의 색상과 굵기를 변경할 수 있도록 설정 화면을 개발'),
          rich(strong('단계별 편집값 보존.'), ' 다른 단계로 이동할 때 현재 단계의 색상과 굵기를 보관하고 돌아오면 복원. 기존 값을 화면에 불러올 때 발생하는 선택 이벤트와 사용자 변경을 구분해 편집값이 덮어쓰이지 않도록 처리'),
        ],
      },
      {
        id: 'homepage',
        title: '자사 홈페이지',
        items: [
          'React, Vite, SCSS로 회사와 제품 소개, 공지사항, 문의 화면을 갖춘 자사 반응형 홈페이지 개발, Sanity 기반 공지 조회와 검색 및 Google Apps Script를 통한 첨부파일 문의 접수 연동',
        ],
      },
    ],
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

function getCareerMonths(start: Date, end: Date) {
  const years = end.getFullYear() - start.getFullYear()
  const months = end.getMonth() - start.getMonth()
  const dayAdjustment = end.getDate() < start.getDate() ? 1 : 0
  const totalMonths = years * 12 + months - dayAdjustment

  if (end < start) return 0

  // 완전히 경과한 개월 수만 계산하고 남은 일수는 올림하지 않는다.
  return totalMonths
}

export function getTotalCareer(entries: readonly CareerEntry[] = careers) {
  const now = new Date()

  const totalMonths = entries.reduce((sum, career) => {
    // 종료일도 근무 기간에 포함하므로 다음 날 0시까지 계산한다.
    const end = career.end
      ? new Date(career.end.getFullYear(), career.end.getMonth(), career.end.getDate() + 1)
      : now
    return sum + getCareerMonths(career.start, end > now ? now : end)
  }, 0)

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  if (years > 0 && months > 0) return `${years}년 ${months}개월`
  if (years > 0) return `${years}년`
  if (months > 0) return `${months}개월`
  return '1개월 미만'
}
