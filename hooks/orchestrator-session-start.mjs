import { access, readFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const inputChunks = []
for await (const chunk of process.stdin) {
  inputChunks.push(chunk)
}
const input = Buffer.concat(inputChunks).toString('utf8')
let event

try {
  event = JSON.parse(input)
} catch {
  console.error('Orchestrator session-start hook expected a JSON event on stdin.')
  process.exit(1)
}

if (typeof event.cwd !== 'string' || event.cwd.length === 0) {
  console.error('Orchestrator session-start hook requires the session cwd.')
  process.exit(1)
}

const root = path.resolve(event.cwd)
const requiredArtifacts = [
  'SDLC Execution/CP-4/requirements.md',
  'SDLC Execution/CP-4/architecture.md',
  'SDLC Execution/CP-4/impl-plan.md',
]

const existingArtifacts = []
const missingArtifacts = []

for (const relativePath of requiredArtifacts) {
  try {
    await access(path.join(root, relativePath))
    existingArtifacts.push(relativePath)
  } catch (error) {
    if (error.code === 'ENOENT') {
      missingArtifacts.push(relativePath)
    } else {
      throw error
    }
  }
}

let scripts = []
try {
  const packageJson = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'))
  scripts = ['typecheck', 'test', 'build', 'test:e2e'].filter(
    (name) => typeof packageJson.scripts?.[name] === 'string',
  )
} catch (error) {
  console.error(`Could not read the project package.json: ${error.message}`)
  process.exit(1)
}

const status = [
  `CP-4 SDLC artifacts present: ${existingArtifacts.length}/${requiredArtifacts.length}.`,
  missingArtifacts.length
    ? `Missing artifacts: ${missingArtifacts.join(', ')}.`
    : 'Required baseline artifacts are available.',
  `Available validation scripts: ${scripts.length ? scripts.join(', ') : 'none detected'}.`,
  'Use the agentic-sdlc, react-vite-dev, react-code-development, and code-verification skills. Respect stage approvals; do not claim MCP access or validation that did not occur.',
].join(' ')

process.stdout.write(JSON.stringify({ additionalContext: status }))
