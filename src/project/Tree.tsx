import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronRight, FileText, Folder as FolderIcon, FolderOpen } from 'lucide-react'

export interface Folder {
  count: number
  // missing when the folder was copied in from somewhere else, and is too big to list
  folders?: Record<string, Folder>
  files?: string[]
}

const row = 'flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm md:text-base'
const files = (count: number) => `${count.toLocaleString('en-IN')} ${count === 1 ? 'file' : 'files'}`
// Folders and files that start with a dot are settings, so they come last
const visibleFirst = (a: string, b: string) => Number(a.startsWith('.')) - Number(b.startsWith('.')) || a.localeCompare(b)

const Branch = ({ name, folder, path, link }: { name: string; folder: Folder; path: string; link: string }) => {
  const [open, setOpen] = useState(false)

  if (!folder.folders)
    return (
      <li>
        <a href={`${link}/tree/main/${path}`} className={`${row} pl-8 text-foreground-soft hover:bg-surface`}>
          <FolderIcon aria-hidden="true" className="size-4 shrink-0 text-foreground-faint" />
          {name}
          <span className="ml-auto text-sm text-foreground-faint">{files(folder.count)}</span>
        </a>
      </li>
    )

  return (
    <li>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`${row} cursor-pointer text-foreground-strong hover:bg-surface`}>
        <ChevronRight aria-hidden="true" className={`size-4 shrink-0 text-foreground-faint transition-transform duration-200 ${open ? 'rotate-90' : ''}`} />
        {open ? (
          <FolderOpen aria-hidden="true" className="size-4 shrink-0 text-highlight" />
        ) : (
          <FolderIcon aria-hidden="true" className="size-4 shrink-0 text-foreground-muted" />
        )}
        {name}
        <span className="ml-auto text-sm text-foreground-faint">{files(folder.count)}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="ml-4 border-l border-border pl-2">
              <Tree folder={folder} path={`${path}/`} link={link} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

// The files of a repository. Folders open when they are pressed, and files open on GitHub
const Tree = ({ folder, path = '', link }: { folder: Folder; path?: string; link: string }) => (
  <ul>
    {Object.entries(folder.folders ?? {})
      .sort(([a], [b]) => visibleFirst(a, b))
      .map(([name, inside]) => (
        <Branch key={name} name={name} folder={inside} path={path + name} link={link} />
      ))}
    {[...(folder.files ?? [])].sort(visibleFirst).map((name) => (
      <li key={name}>
        <a href={`${link}/blob/main/${encodeURI(path + name)}`} className={`${row} pl-8 text-foreground-muted transition-colors hover:bg-surface hover:text-foreground`}>
          <FileText aria-hidden="true" className="size-4 shrink-0 text-foreground-faint" />
          <span className="min-w-0 break-words">{name}</span>
        </a>
      </li>
    ))}
  </ul>
)

export default Tree
