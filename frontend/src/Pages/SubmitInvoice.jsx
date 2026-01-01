import React from 'react'
import { Container } from '../components'
import UploadInvoice from '../components/UploadInvoice'
function SubmitInvoice() {
  return (
    <div className='py-8 w-full'>
        <Container>
        <UploadInvoice/>
        </Container>
    </div>
  )
}

export default SubmitInvoice