const  userRepository = require('../repositories/userRepository')
const { hashPassword, comparePassword} = require('../utils/encryption')
const { signAccessToken, signRefreshToken, verifyRefreshToken, verifyAccessToken}= require('../utils/jwt')
const {UnauthorisedError, BusinessError , NotFoundError}=require('../utils/errors')



// in memory failed attempts 

const loginAttempts={}

const authService= {
    
    login: async (email, password, ip) => {

    console.log("LOGIN INPUT:", email, password)

    const user = await userRepository.findByEmail(email);

    console.log("DB USER:", user)

    if (!user) throw new UnauthorisedError('Invalid Credentials')

    if (!user.isActive) throw new UnauthorisedError('Account Deactivated.')

    // check failed attempts
    const attempts = loginAttempts[email] || 0
    if (attempts >= 5) {
        throw new BusinessError('Account locked. Try after 15 minutes.')
    }

    // verify password
    const isValid = password === user.passwordHash    //corrected
    if (!isValid) {
        loginAttempts[email] = attempts + 1
        throw new UnauthorisedError('Invalid Credentials.')
    }

    // reset failed attempts
    delete loginAttempts[email]

    const roles = await userRepository.getRoles(user.id)

    const payload = {
        userId: user.id,
        tenantId: user.tenantId,
        roles: roles.map(r => r.name)
    }

    const accessToken = signAccessToken(payload)
    const refreshToken = signRefreshToken({ userId: user.id })

    await userRepository.updateRefreshToken(user.id, refreshToken)

    console.log(`[AUDIT] Login: ${email} from IP: ${ip} at ${new Date()}`)

    return {
        accessToken,
        refreshToken,
        user: {
            id: user.id,
            email: user.email,
            tenantId: user.tenantId,
            roles: roles.map(r => r.name)
        }
    }
},

    refreshToken : async(token)=> {

         console.log("Incoming token:", token);   // 👈 ADD HERE

    const decoded = verifyRefreshToken(token);
    console.log("Decoded:", decoded);        // 👈 ADD HERE

    const user = await userRepository.findById(decoded.userId);
    console.log("User from DB:", user);      // 👈 ADD HERE

    console.log("Stored token:", user?.refreshToken);  // 👈 ADD HERE

        
        

         if(!user|| user.refreshToken !==token) throw new UnauthorisedError('Invalid refresh token.')

              const roles=await userRepository.getRoles(user.id)
              const accessToken= signAccessToken({userId: user.id, tenantId: user.tenantId, roles:roles.map(r=>r.name)})


              return { accessToken}
         },

         logout: async(userId)=> {
            await userRepository.updateRefreshToken(userId, null)
            return{ message: 'Logged out successfully.'}


         },

         forgotPassword: async (email) => {

    console.log("Incoming email:", email);   // ✅ DEBUG

    const user = await userRepository.findByEmail(email)

    console.log("Found user:", user);        // ✅ DEBUG

    if (!user) return { message: 'If this email exists, a reset link has been sent' }

    const resetToken = signAccessToken({
        userId: user.id,
        purpose: 'reset'
    })

    user.resetToken = resetToken

    console.log("[RESET TOKEN]:", resetToken)   // ✅ IMPORTANT

    return { message: 'If this email exists, a reset link has been sent' }
},

      resetPassword: async (token, newPassword) => {

    const decoded = verifyAccessToken(token)

    if (decoded.purpose !== 'reset') {
        throw new UnauthorisedError('Token expired or invalid.')
    }

    const user = await userRepository.findById(decoded.userId)

    if (!user) throw new NotFoundError('User not found')

    // 🔥 ADD THIS CHECK
    if (user.resetToken !== token) {
        throw new UnauthorisedError('Invalid or already used token.')
    }

    const passwordHash = await hashPassword(newPassword)

    await userRepository.update(user.id, {
        passwordHash,
        resetToken: null
    })

    return { message: 'Password reset successful.' }
}
        }




module.exports=authService;