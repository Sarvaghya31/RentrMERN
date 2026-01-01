import React from 'react'
import { Container } from '../components'
import ContractorSearchResults from '../components/ContractorSearchResults'
function SearchResults() {
    return (
      <div className='py-8 w-full'>
      <Container>
          <ContractorSearchResults/>
      </Container>
      </div>
  )
}

export default SearchResults