import React from 'react'

export const Card = ({ children, className }: any) => (
  <div data-testid="card" className={className}>{children}</div>
)

export const CardContent = ({ children, className }: any) => (
  <div data-testid="card-content" className={className}>{children}</div>
)

export const CardHeader = ({ children, className }: any) => (
  <div data-testid="card-header" className={className}>{children}</div>
)

export const CardTitle = ({ children, className }: any) => (
  <div data-testid="card-title" className={className}>{children}</div>
)

export const CardDescription = ({ children, className }: any) => (
  <div data-testid="card-description" className={className}>{children}</div>
)

export const Button = ({ children, onClick, disabled, asChild, variant, className, ...props }: any) => {
  if (asChild && children) {
    return children
  }
  return (
    <button onClick={onClick} disabled={disabled} className={className} {...props}>
      {children}
    </button>
  )
}

export const Badge = ({ children, className, variant }: any) => (
  <span data-testid="badge" className={className}>{children}</span>
)

export const Separator = ({ className }: any) => (
  <hr data-testid="separator" className={className} />
)
