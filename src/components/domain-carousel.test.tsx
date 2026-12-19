import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'

import { DomainCarousel } from './domain-carousel'

afterEach(() => {
  vi.useRealTimers()
})

it.each(['blur', 'leave'])(
  'holds the destination after %s until both interactions end',
  (first) => {
    vi.useFakeTimers()
    render(<DomainCarousel />)
    const link = screen.getByRole('link', { name: /^gas\.puuid\.com/i })
    const initial = link.getAttribute('href')
    fireEvent.mouseEnter(link)
    act(() => link.focus())
    const blur = () => act(() => link.blur())
    const leave = () => fireEvent.mouseLeave(link)
    if (first === 'blur') blur()
    else leave()
    act(() => vi.advanceTimersByTime(4200))
    expect(link).toHaveAttribute('href', initial)
    if (first === 'blur') leave()
    else blur()
    act(() => vi.advanceTimersByTime(4200))
    expect(link).not.toHaveAttribute('href', initial)
  },
)
