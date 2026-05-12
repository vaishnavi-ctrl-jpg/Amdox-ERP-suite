const authService=require('../services/authService')

const authController = {
   
   login:async(req, res, next) => {

      console.log("DEBUG authService:", authService); // 👈 ADD HERE

        
      try {
            const { email, password}=req.body 
            const ip= req.ip|| req.headers['x-forwarded-for'] || 'unknown'
            const result=await authService.login(email, password, ip)
  
            res.status(200).json({success: true, data: result})
        } 
        
        catch (err) {
            next(err)
         }
   },

   refreshToken:async(req, res, next)=>{
    try {
        const{refreshToken}=req.body
        const result = await authService.refreshToken(refreshToken)
        res.status(200).json({ success : true, data: result })
    } catch (err) {
        next(err)
    }
   }, 

   logout:async(req, res, next)=>{
    try {
        const result= await authService.logout(req.user.userId)
        res.status(200).json({ success : true , data: result})

    } catch (err) {
        next(err)
    }

   },

   forgotPassword : async(req, res, next)=> {
      
    try{
    const { email }=req.body
    const result=await authService.forgotPassword(email)
    res.status(200).json({ success: true , data: result})

   }  catch(err){
    next(err)
   }



}, 

      resetPassword: async(req, res, next)=> {
        try {
            const { token , newPassword }= req.body
            const result= await authService.resetPassword(token, newPassword)

            res.status(200).json({ success : true, data: result})
        } catch (err) {
            next(err)
        }
      }

}




module.exports=authController;