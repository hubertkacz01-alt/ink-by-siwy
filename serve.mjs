import { spawn } from 'child_process'

const child = spawn('npx', ['vite', '--port', '3000'], {
  stdio: 'inherit',
  shell: true,
  cwd: process.cwd(),
})

child.on('exit', (code) => process.exit(code ?? 0))
