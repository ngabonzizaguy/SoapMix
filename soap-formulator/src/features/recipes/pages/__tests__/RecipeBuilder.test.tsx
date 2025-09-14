import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import RecipeBuilder from '../RecipeBuilder'

describe('RecipeBuilder', () => {
  it('renders sliders and cards', () => {
    render(<RecipeBuilder />)
    expect(screen.getByText('Composition')).toBeInTheDocument()
    expect(screen.getByText('Estimated Cost')).toBeInTheDocument()
  })
})

