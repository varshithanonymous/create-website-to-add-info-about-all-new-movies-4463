import './globals.css'

export const metadata = {
  title: 'Create Website To Add Info About All New Movies - Complete Guide',
  description: 'Comprehensive guide and insights about create website to add info about all new movies',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  )
}