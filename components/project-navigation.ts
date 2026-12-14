// Both the artwork and the command palette can open a specific case study.
export function openProject(index: number) {
  const mobile = window.matchMedia('(max-width: 767px)').matches
  const selector = mobile ? '.mobile-project-toggle' : '.collection-option'
  const section = document.getElementById('projects')
  const option = section?.querySelectorAll<HTMLButtonElement>(selector)[index]
  if (!option || !section) return
  if (option.getAttribute('aria-expanded') !== 'true') option.click()
  requestAnimationFrame(() => {
    const target = mobile ? option : section
    target.scrollIntoView({ block: 'start' })
    option.focus({ preventScroll: true })
  })
}
