import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const children = new Set()
let stopping = false
let exitCode = 0

function stop(code = 0) {
  if (stopping) return

  stopping = true
  exitCode = code

  for (const child of children) {
    child.kill('SIGTERM')
  }

  if (children.size === 0) {
    process.exit(exitCode)
  }
}

function start(name, project, executable, args) {
  const workingDirectory = resolve(root, project)
  const scriptPath = resolve(workingDirectory, executable)

  if (!existsSync(scriptPath)) {
    console.error(`${name} dependencies are missing. Run npm install in ${project}.`)
    stop(1)
    return
  }

  const child = spawn(process.execPath, [scriptPath, ...args], {
    cwd: workingDirectory,
    stdio: 'inherit',
  })

  children.add(child)

  child.once('error', (error) => {
    children.delete(child)
    console.error(`Could not start ${name}: ${error.message}`)
    stop(1)
  })

  child.once('exit', (code, signal) => {
    children.delete(child)

    if (!stopping) {
      console.error(`${name} stopped${signal ? ` (${signal})` : ` with exit code ${code}`}.`)
      stop(code || 1)
    } else if (children.size === 0) {
      process.exit(exitCode)
    }
  })
}

process.on('SIGINT', () => stop(0))
process.on('SIGTERM', () => stop(0))

console.log('Starting portfolio API and frontend. Press Ctrl+C to stop both.')
start('Backend', 'backend', 'node_modules/nodemon/bin/nodemon.js', ['src/server.js'])
start('Frontend', 'frintend', 'node_modules/vite/bin/vite.js', [])
