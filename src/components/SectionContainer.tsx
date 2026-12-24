import { type ReactNode } from 'react'

const SectionContainer = ({children, id}: {children: ReactNode, id?: string}) => {
  return (
    <section id={id} className='mb-16 md:mb-20 scroll-mt-8'>
        {children}
    </section>
  )
}

export default SectionContainer