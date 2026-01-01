import React from 'react'
import { Container } from '../components'
function Home() {
  return (
    <div className='py-8 w-full'>
        <Container>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-3xl px-6 text-center">
        <h1 className="text-3xl font-semibold text-gray-800 mb-4">
          Welcome to the Project
        </h1>

        <h2 className="text-xl text-gray-700 mb-6">
          Contractor – Worker Management System
        </h2>

        <p className="text-gray-600 leading-relaxed">
          This platform is designed to manage job postings, contractor work
          orders, approvals, document workflows, and project updates in a
          structured and efficient manner.
        </p>
      </div>
    </div>
        </Container>
    </div>
  )
}

export default Home