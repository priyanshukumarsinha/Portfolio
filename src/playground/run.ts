export interface Result {
  output: string
  errors: string
}

const LONGEST_RUN = 10_000

// Every run gets a new worker, so a program that never ends can be stopped
export function run(language: string, code: string, options: string[]): Promise<Result> {
  return new Promise((resolve) => {
    const worker = new Worker('/playground/worker.js')
    const finish = (result: Result) => {
      clearTimeout(timer)
      worker.terminate()
      resolve(result)
    }
    const timer = setTimeout(
      () => finish({ output: '', errors: 'Stopped after 10 seconds. Try a smaller program.' }),
      LONGEST_RUN,
    )
    worker.onmessage = ({ data }) => finish(data)
    worker.onerror = () =>
      finish({ output: '', errors: 'The language did not load. Check your connection and run it again.' })
    worker.postMessage({ language, code, options })
  })
}
