import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Agent from './Pages/Agent.jsx'
import Contractor from './Pages/Contractor.jsx'
import DetailedWorkOrder from './Pages/DetailedWorkOrder.jsx'
import Home from './Pages/Home.jsx'
import LoginPage from './Pages/LoginPage.jsx'
import SignupPage from './Pages/SignupPage.jsx'
import SubmitInvoice from './Pages/SubmitInvoice.jsx'
import SubmitWorkPlan from './Pages/SubmitWorkPlan.jsx'
import WorkOrderApplication from './Pages/WorkOrderApplication.jsx'
import AuthLayout from './components/AuthLayout.jsx'
import JobPostPage from './Pages/JobPostPage.jsx'
import Apply from './Pages/Apply.jsx'
import SearchResults from './Pages/SearchResults.jsx'


const router=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {
        index:true,
        element:<Home/>
      },
      {
        path:"login",
        element:(
          <AuthLayout authentication={false}>
            <LoginPage/>
          </AuthLayout>
        )
      },
      {
        path:"register",
                element:(
                  <AuthLayout authentication={false}>
                    <SignupPage/>
                  </AuthLayout>
                )
      },
      {
        path:"agent",
        children:[
          {index:true,
            element:(<AuthLayout authentication>
               <Agent/>
            </AuthLayout>)
          },
          {
            path:"showJob/:jobid",
            element:(
              <AuthLayout authentication>
                <WorkOrderApplication/>
              </AuthLayout>
            )
          },
          {
            path:"updates/:workOrderid",
            element:(
              <AuthLayout authentication>
                <DetailedWorkOrder/>
              </AuthLayout>
            )
          },
          {
            path:"submitJob",
            element:(
              <AuthLayout authentication>
                <JobPostPage/>
              </AuthLayout>
            )
          }
        ]
      },
      {
        path:"contractor",
        children:[
          {
            index:true,
            element:(<AuthLayout authentication>
              <Contractor/>
            </AuthLayout>)
          },
          {
            path:"updates/:workOrderid",
            element:(
              <AuthLayout authentication>
                <DetailedWorkOrder/>
              </AuthLayout>
            )
          },
          {
            path:"apply/:id",
            element:(
                <AuthLayout authentication>
                  <Apply/>
                </AuthLayout>
            )
          },
          {
            path:"uploadPlan/:workOrderid",
            element:(
              <AuthLayout authentication>
                <SubmitWorkPlan/>
              </AuthLayout>
            )
          },
          {
            path:"uploadInvoice/:workOrderid",
            element:(
              <AuthLayout authentication>
                <SubmitInvoice/>
              </AuthLayout>
            )
          },
          {
            path:"search",
            element:(
              <AuthLayout authentication>
                <SearchResults/>
              </AuthLayout>
              
            )

          }
          
        ]
      }

    ]
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
  </StrictMode>,
)
