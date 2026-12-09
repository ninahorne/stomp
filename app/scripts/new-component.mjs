#!/usr/bin/env node
// Scaffolds src/components/<group>/<Name>/{Name.tsx,Name.stories.tsx,Name.test.tsx}
//
//   pnpm new:component shared/Badge
//   pnpm new:component copperKnob/SearchDancesFilters
//   pnpm new:component Badge            (group defaults to "shared")

import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const COMPONENTS_DIR = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../src/components',
)

const fail = (message) => {
  console.error(`✖ ${message}`)
  process.exit(1)
}

const [arg] = process.argv.slice(2)

if (!arg || arg === '--help' || arg === '-h') {
  console.log(
    [
      'Usage: pnpm new:component <group>/<ComponentName>',
      '',
      'Examples:',
      '  pnpm new:component shared/Badge',
      '  pnpm new:component copperKnob/SearchDancesFilters',
      '',
      'Creates src/components/<group>/<ComponentName>/ with the component,',
      'a Storybook file and a React Testing Library test file.',
    ].join('\n'),
  )
  process.exit(arg ? 0 : 1)
}

const parts = arg.split('/').filter(Boolean)

if (parts.length > 2) {
  fail(`Expected "<group>/<ComponentName>", got "${arg}"`)
}

const name = parts.pop()
const group = parts.pop() ?? 'shared'

if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) {
  fail(`Component name must be PascalCase, got "${name}"`)
}

const componentTemplate = `type ${name}Props = {
  label: string
}

const ${name} = ({ label }: ${name}Props) => {
  return <div>{label}</div>
}

export default ${name}
`

const storiesTemplate = `import type { Meta, StoryObj } from '@storybook/react-vite'
import ${name} from './${name}.tsx'

const meta = {
  title: '${group}/${name}',
  component: ${name},
  tags: ['autodocs'],
} satisfies Meta<typeof ${name}>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: '${name}',
  },
}
`

const testTemplate = `import { render, screen } from '@testing-library/react'
import ${name} from './${name}.tsx'

describe('${name}', () => {
  it('renders the label', () => {
    render(<${name} label="${name}" />)

    expect(screen.getByText('${name}')).toBeInTheDocument()
  })
})
`

const dir = join(COMPONENTS_DIR, group, name)

if (existsSync(dir)) {
  fail(`src/components/${group}/${name} already exists`)
}

if (!existsSync(join(COMPONENTS_DIR, group))) {
  const groups = existsSync(COMPONENTS_DIR)
    ? (await readdir(COMPONENTS_DIR, { withFileTypes: true }))
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
    : []
  console.log(
    `• Creating new group "${group}"${groups.length ? ` (existing: ${groups.join(', ')})` : ''}`,
  )
}

await mkdir(dir, { recursive: true })

const files = [
  [`${name}.tsx`, componentTemplate],
  [`${name}.stories.tsx`, storiesTemplate],
  [`${name}.test.tsx`, testTemplate],
]

await Promise.all(files.map(([file, body]) => writeFile(join(dir, file), body)))

console.log(`✔ Created src/components/${group}/${name}/`)
for (const [file] of files) {
  console.log(`  src/components/${group}/${name}/${file}`)
}
