import { Fraunces, Manrope } from 'next/font/google'
import React from 'react'
import './styles.css'

const display = Fraunces({ subsets: ['latin'], variable: '--font-display' })
const body = Manrope({ subsets: ['latin'], variable: '--font-body' })

export const metadata = {
  description: "We don't just create. We keep your digital presence growing.",
  title: 'LolaCMS – Digital Care & Growth',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html className={`${display.variable} ${body.variable}`} lang="en">
      <body>{children}</body>
    </html>
  )
}
