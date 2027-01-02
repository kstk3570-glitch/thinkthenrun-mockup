/** 대학별 학과 목록. 공공데이터포털 자료를 scripts/build-departments.mjs로 줄인 것입니다. */
export type Departments = {
  /** 자료 기준일 */
  asOf: string
  /** [학교 이름, 시도, 구분(4 대학교, 2 전문대학, c 사이버대와 방송통신대), 홈페이지] */
  schools: [string, string, '4' | '2' | 'c', string][]
  /** 학과 묶음별 [학교 번호, 그 학교에서 쓰는 학과 이름들] */
  majors: Record<string, [number, string[]][]>
}

let loading: Promise<Departments> | null = null
/** 큰 파일이라 학과 화면에서만 받습니다. 실패하면 다음에 다시 받습니다. */
export const loadDepartments = () =>
  (loading ??= import('../content/departments.json')
    .then((m) => m.default as unknown as Departments)
    .catch((error) => {
      loading = null
      throw error
    }))
