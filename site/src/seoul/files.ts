// 지도와 모델을 만드는 코드는 site/blender/seoul에 있습니다. 파일을 바꾸면 이 숫자를 올립니다.
const VERSION = 5
export const at = (file: string) => `${import.meta.env.BASE_URL}seoul/${file}?v=${VERSION}`

/** 하늘에서 본 서울 그림. 휴대폰은 작은 것을 쓴다. */
export const mapImage = (lite: boolean) => at(lite ? 'lite/seoul.webp' : 'seoul.webp')
