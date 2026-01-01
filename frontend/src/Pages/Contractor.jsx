import { Container } from "../components";
import ContractorWorkBoard from "../components/ContractorWorkBoard";
import ContractorSearchBar from "../components/ContractorSearchBar";
import React from 'react'

function Contractor() {
  return (
    <div className='py-8 w-full'>
        <Container>
            <ContractorSearchBar/>
            <ContractorWorkBoard/>
        </Container>
    </div>
  )
}

export default Contractor