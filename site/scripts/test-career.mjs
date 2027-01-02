// 유형별 질문과 추천이 어긋나지 않는지 모든 답 조합으로 확인합니다.
import assert from 'node:assert/strict'
import { build } from 'esbuild'

const out = await build({
  stdin: { contents: "export * from './src/lib/career'; export * from './src/lib/careerQuiz'", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, format: 'esm', write: false
})
const { JOBS, TYPES, jobById, questionsFor, recommend, pathsOf, rankOf, QUIZ_LENGTH } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`)

for (const job of JOBS.filter((item) => item.score)) assert(pathsOf(job.id).length, `${job.name}: 들어가는 길이 없습니다`)

let cases = 0
TYPES.forEach((type, t) => {
  const questions = questionsFor(t)
  assert.equal(questions.length, QUIZ_LENGTH)
  for (const option of questions.flatMap((question) => question.options)) {
    assert(option.type !== t, `${type.name}: 자기 유형을 더하는 답 "${option.text}"`)
    for (const id of option.jobs ?? []) {
      assert(jobById(id)?.score, `${type.name}: 없는 직업 ${id}`)
      assert(rankOf(jobById(id), t) < 3, `${type.name}: ${id}는 이 유형과 멉니다`)
    }
  }
  const seen = new Set()
  const walk = (answers) => {
    if (answers.length < questions.length) return questions[answers.length].options.forEach((_, i) => walk([...answers, i]))
    cases++
    const top = recommend(t, answers).slice(0, 5)
    assert.equal(top.length, 5)
    assert(top.every((match) => match.why.length && Number.isFinite(match.fit)))
    const wanted = questions[0].options[answers[0]].jobs
    assert(wanted.includes(top[0].job.id), `${type.name} ${answers}: 고른 일감이 맨 앞에 없습니다`)
    top.forEach((match) => seen.add(match.job.id))
  }
  walk([])
  console.log(`${type.name}: 추천에 나온 직업 ${seen.size}개`)
})
console.log(`답 조합 ${cases}개 통과`)
