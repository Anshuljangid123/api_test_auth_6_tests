
import { Request, Response, NextFunction , RequestHandler} from 'express'
import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node'


// @ts-ignore
export const clerkAuth :RequestHandler = ClerkExpressRequireAuth({
    //@ts-ignore
  onError: (_err : any , _req : Request, res : Response) : any => {
    
    return res.status(401).json({
     
      success: false,
      message: 'Unauthorized',
      
    })
  },
})
