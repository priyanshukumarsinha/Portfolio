import { useEffect, useRef, useState } from 'react'
import { languages, type Language } from './languages'
import { run, type Result } from './run'
import DockElement from '../DockElement'

const START = languages[0]
const focus = 'outline-none focus-visible:ring-2 focus-visible:ring-ring'

function languageFromAddress(): Language {
  return languages.find(({ id }) => `#${id}` === window.location.hash) ?? START
}

// "Line 6, Col 9" and "line 2:" become 6 and 2
function findLines(errors: string): Set<number> {
  return new Set([...errors.matchAll(/\bline (\d+)/gi)].map((match) => Number(match[1])))
}

const Choice = ({ isChosen, onChoose, children }: { isChosen: boolean; onChoose: () => void; children: string }) => (
  <button
    type="button"
    aria-pressed={isChosen}
    onClick={onChoose}
    className={`min-h-10 rounded-md border px-3 text-sm ${focus} ${
      isChosen ? 'border-border-hover bg-surface-strong text-foreground' : 'border-border text-foreground-soft hover:border-border-hover'
    }`}
  >
    {children}
  </button>
)

const Workspace = ({ language }: { language: Language }) => {
  const [example, setExample] = useState(language.examples[0])
  const [code, setCode] = useState(example.code)
  const [values, setValues] = useState(example.values ?? '')
  const [view, setView] = useState(language.views[0])
  const [result, setResult] = useState<Result | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const latestRun = useRef(0)
  const gutter = useRef<HTMLDivElement>(null)

  const start = async (code: string, values: string, view: Language['views'][number]) => {
    const words = values.split(/\s+/).filter(Boolean)
    const wrong = view.valueOptions && words.find((word) => !/^[^=]+=.+$/.test(word))
    if (wrong) {
      setResult({ output: '', errors: `Write each starting value as a name, = and a value. "${wrong}" is not.` })
      return
    }
    const options = view.valueOptions && words.length > 0 ? [...view.valueOptions, ...words] : view.options
    const thisRun = ++latestRun.current
    setIsRunning(true)
    const next = await run(language.id, code, options)
    // a newer run may have started meanwhile
    if (thisRun !== latestRun.current) return
    setResult(next)
    setIsRunning(false)
  }

  // Show a result straight away, so that the page explains itself
  useEffect(() => {
    const { code, values = '' } = language.examples[0]
    start(code, values, language.views[0])
    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      latestRun.current++
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const chooseExample = (next: Language['examples'][number]) => {
    setExample(next)
    setCode(next.code)
    setValues(next.values ?? '')
    start(next.code, next.values ?? '', view)
  }

  const wrongLines = findLines(result?.errors ?? '')
  const lineCount = code.split('\n').length

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form
        className="flex min-w-0 flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          start(code, values, view)
        }}
      >
        <div role="group" aria-label="Examples" className="flex flex-wrap gap-2">
          {language.examples.map((item) => (
            <Choice key={item.name} isChosen={item === example} onChoose={() => chooseExample(item)}>
              {item.name}
            </Choice>
          ))}
        </div>

        <div className="flex h-80 overflow-hidden rounded-lg border border-border-strong bg-surface font-mono text-sm leading-6 focus-within:border-ring lg:h-[26rem]">
          <div ref={gutter} aria-hidden="true" className="shrink-0 select-none overflow-hidden py-3 text-right text-foreground-faint">
            {Array.from({ length: lineCount }, (_, index) => (
              <div key={index} className={`px-3 ${wrongLines.has(index + 1) ? 'bg-destructive/25 text-destructive-foreground' : ''}`}>
                {index + 1}
              </div>
            ))}
            <div className="h-6" />
          </div>
          <textarea
            aria-label={`${language.name} program`}
            value={code}
            onChange={(event) => {
              setCode(event.target.value)
              setResult((result) => result && { ...result, errors: '' })
            }}
            onScroll={(event) => {
              if (gutter.current) gutter.current.scrollTop = event.currentTarget.scrollTop
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) event.currentTarget.form?.requestSubmit()
            }}
            wrap="off"
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            className="min-w-0 flex-1 resize-none bg-transparent py-3 pr-3 text-base leading-6 text-foreground-strong outline-none sm:text-sm sm:leading-6"
          />
        </div>

        {language.valuesHint && (
          <label className="flex flex-col gap-2 text-sm text-foreground-soft">
            Starting values
            <input
              value={values}
              onChange={(event) => setValues(event.target.value)}
              placeholder={language.valuesHint}
              disabled={!view.valueOptions}
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className={`h-11 rounded-md border border-border-strong bg-surface px-3 font-mono text-base text-foreground-strong placeholder:text-foreground-faint disabled:opacity-50 sm:text-sm ${focus}`}
            />
          </label>
        )}

        <button
          type="submit"
          disabled={isRunning}
          className={`h-11 rounded-md bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60 sm:self-start ${focus}`}
        >
          {isRunning ? 'Running' : 'Run'}
        </button>
      </form>

      <section aria-label="Result" className="flex min-w-0 flex-col gap-4">
        {language.views.length > 1 && (
          <div role="group" aria-label="What to show" className="flex flex-wrap gap-2">
            {language.views.map((item) => (
              <Choice
                key={item.name}
                isChosen={item === view}
                onChoose={() => {
                  setView(item)
                  start(code, values, item)
                }}
              >
                {item.name}
              </Choice>
            ))}
          </div>
        )}
        <div aria-live="polite" className="flex flex-col gap-3">
          {result?.errors && (
            <pre className="whitespace-pre-wrap rounded-lg border border-destructive/40 bg-destructive/10 p-4 font-mono text-sm leading-6 text-destructive-foreground">
              {result.errors}
            </pre>
          )}
          {result?.output && (
            <pre
              tabIndex={0}
              aria-label="Output"
              className={`overflow-x-auto rounded-lg border border-border p-4 font-mono text-xs leading-5 text-foreground-strong sm:text-sm sm:leading-6 ${focus}`}
            >
              {result.output.replace(/^\n+/, '')}
            </pre>
          )}
        </div>
      </section>
    </div>
  )
}

const Playground = () => {
  const [language, setLanguage] = useState(languageFromAddress)

  useEffect(() => {
    const update = () => setLanguage(languageFromAddress())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 pt-10 pb-40 md:px-8 md:pt-14">
        <header className="flex flex-col gap-3">
          <a href="/" className={`self-start rounded text-sm text-foreground-soft underline underline-offset-4 hover:text-foreground ${focus}`}>
            Priyanshu Kumar Sinha
          </a>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Try my three small languages</h1>
          <p className="max-w-2xl text-foreground-soft">
            They are written in C++, to learn how compilers work. Change a program and run it. Everything happens in
            your browser, and nothing you type is sent anywhere.
          </p>
        </header>

        <nav aria-label="Languages" className="-mx-6 overflow-x-auto border-b border-border-strong px-6 md:mx-0 md:px-0">
          <ul className="flex gap-6">
            {languages.map(({ id, name }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={id === language.id ? 'page' : undefined}
                  className={`block border-b-2 py-3 font-medium ${focus} ${
                    id === language.id ? 'border-foreground text-foreground' : 'border-transparent text-foreground-muted hover:text-foreground'
                  }`}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="max-w-3xl text-foreground-soft">
          {language.summary} {language.credit}{' '}
          <a
            href={`https://github.com/priyanshukumarsinha/${language.name}`}
            className={`rounded underline underline-offset-4 hover:text-foreground ${focus}`}
          >
            Read the {language.name} code
          </a>
        </p>

        <Workspace key={language.id} language={language} />
      </main>
      <DockElement />
    </div>
  )
}

export default Playground
