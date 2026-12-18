import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'

const ts = createRequire(import.meta.url)('typescript')
const source = await readFile(new URL('../src/app/verify-email/page.tsx', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, { compilerOptions: {
  jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
} })

// Exercise the actual page handlers with an in-memory browser and API.
function page(fragment, responses) {
  const calls = []
  const ref = { current: null }
  const location = { hash: '#' + fragment, pathname: '/verify-email' }
  const history = { replaceState(_state, _title, path) {
    assert.equal(path, '/verify-email')
    location.hash = ''
  } }
  let state = 'ready'
  class ApiError extends Error {
    constructor(status) { super(); this.status = status }
  }
  const modules = {
    react: {
      useRef: () => ref,
      useState: () => [state, value => { state = value }],
      useLayoutEffect: effect => { effect(); effect() },
    },
    'react/jsx-runtime': { jsx: (tag, props) => ({ tag, props }), jsxs: (tag, props) => ({ tag, props }) },
    '@/lib/apiClient': { ApiError, apiRequest: async (path, options) => {
      calls.push({ path, options })
      const status = responses.shift()
      if (status !== 200) throw new ApiError(status)
    } },
  }
  const exports = {}
  new Function('exports', 'require', 'window', outputText)(exports, key => modules[key] || {}, { location, history })
  const render = () => exports.default().props.children.props.children[2]
  const button = render()
  return { calls, location, click: button.props.onClick, state: () => state }
}

test('opening scrubs the token and waits for a click, then posts once', async () => {
  const fragment = 'a'.repeat(43)
  const p = page(fragment, [200])
  assert.equal(p.location.hash, '')
  assert.equal(p.calls.length, 0)
  const pending = p.click()
  assert.equal(p.state(), 'busy')
  await pending
  assert.equal(p.state(), 'done')
  const [{ path, options }] = p.calls
  assert.equal(path, '/auth/email/verify')
  assert.equal(options.method, 'POST')
  assert.ok(JSON.parse(options.body).token === fragment)
  assert.ok(options.suppressErrorLog)
  await p.click()
  assert.equal(p.calls.length, 1)
})

test('network retries keep the secret out of the URL and invalid links stop retrying', async () => {
  const p = page('b'.repeat(43), [503, 400])
  await p.click()
  assert.equal(p.state(), 'retry')
  assert.equal(p.location.hash, '')
  await p.click()
  assert.equal(p.state(), 'invalid')
  await p.click()
  assert.equal(p.calls.length, 2)
})

test('missing and malformed fragments never call the API', async () => {
  for (const fragment of ['', 'invalid']) {
    const p = page(fragment, [])
    await p.click()
    assert.equal(p.state(), 'invalid')
    assert.equal(p.calls.length, 0)
  }
})