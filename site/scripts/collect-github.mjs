const user = process.env.GITHUB_USER ?? 'kstk3570-glitch'
const perPage = process.env.GITHUB_REPOS ?? '10'
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'thinkthenrun-automation'
}
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const res = await fetch(
  `https://api.github.com/users/${encodeURIComponent(user)}/repos?per_page=${perPage}&sort=updated`,
  { headers }
)
if (!res.ok) {
  console.error(`GitHub API ${res.status}: ${await res.text()}`)
  process.exit(1)
}

const repos = await res.json()
const items = repos.map((repo) => ({
  title: repo.name,
  url: repo.html_url,
  description: repo.description ?? '',
  language: repo.language ?? '',
  updated: repo.updated_at
}))
console.log(JSON.stringify(items, null, 2))
