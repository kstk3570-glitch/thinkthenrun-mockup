// 16유형의 질문과 추천이 어긋나지 않는지 모든 답 조합으로 확인합니다.
import assert from 'node:assert/strict'
import { build } from 'esbuild'

const out = await build({
  stdin: { contents: "export * from './src/lib/career'; export * from './src/lib/careerQuiz'; export * from './src/lib/sixteen'", resolveDir: process.cwd(), loader: 'ts' },
  bundle: true, format: 'esm', write: false
})
const { JOBS, SIXTEEN, AXES, FINDER, findType, jobById, questionsFor, recommend, pathsOf, QUIZ_LENGTH } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`)

const scored = JOBS.filter((job) => job.score)
for (const job of scored) assert(pathsOf(job.id).length, `${job.name}: 들어가는 길이 없습니다`)

// 문장 열두 쌍: 답 4,096가지가 모두 있는 유형으로 이어지고 16유형이 고르게 나옵니다.
const counts = {}
for (let bits = 0; bits < 2 ** FINDER.length; bits++) {
  const { code } = findType(FINDER.map((_, i) => (bits >> i) & 1))
  counts[code] = (counts[code] ?? 0) + 1
}
assert.deepEqual(Object.keys(counts).sort(), SIXTEEN.map((item) => item.code).sort())
assert(Object.values(counts).every((n) => n === 256))
AXES.forEach(([front, , back], axis) => {
  assert(findType(FINDER.map(() => 0)).code[axis] === front && findType(FINDER.map(() => 1)).code[axis] === back)
})

let cases = 0
const everywhere = new Set()
for (const { code } of SIXTEEN) {
  const questions = questionsFor(code)
  assert.equal(questions.length, QUIZ_LENGTH)
  for (const id of questions[0].options.flatMap((option) => option.jobs ?? [])) assert(jobById(id)?.score, `${code}: 없는 직업 ${id}`)
  const seen = new Set()
  const walk = (answers) => {
    if (answers.length < questions.length) return questions[answers.length].options.forEach((_, i) => walk([...answers, i]))
    cases++
    const top = recommend(code, answers).slice(0, 5)
    assert.equal(top.length, 5)
    assert(top.every((match) => Number.isFinite(match.fit) && match.why.length), `${code} ${answers}: 까닭이 없는 추천`)
    const wanted = questions[0].options[answers[0]].jobs
    if (wanted) assert(wanted.includes(top[0].job.id), `${code} ${answers}: 고른 일감이 맨 앞에 없습니다`)
    top.forEach((match) => { seen.add(match.job.id); everywhere.add(match.job.id) })
  }
  walk([])
  assert(seen.size > 25, `${code}: 추천이 ${seen.size}개 직업에 몰립니다`)
}
console.log(`답 조합 ${cases}개 통과, 추천에 나온 직업 ${everywhere.size}/${scored.length}개`)
const never = scored.filter((job) => !everywhere.has(job.id)).map((job) => job.name)
if (never.length) console.log(`한 번도 나오지 않은 직업: ${never.join(', ')}`)
