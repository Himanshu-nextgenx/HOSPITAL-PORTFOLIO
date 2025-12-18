import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({
    weight: ['400', '500', '600', '700'],
    subsets: ['latin'],
    variable: '--font-poppins'
})

export const metadata: Metadata = {
    title: 'Nirmala Multispeciality Hospital',
    description: 'Premium healthcare in Rewari, Haryana. Mother, Child, ICU & Trauma Centre.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={cn(inter.variable, poppins.variable, "font-sans antialiased bg-slate-50")}>
                {children}
            </body>
        </html>
    )
}
