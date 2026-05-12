const userRepository= require('../repositories/userRepository')
const{ hashPassword}=require('../utils/encryption')
const{NotFoundError, ConflictError }= require('../utils/errors')



const userService= {
    create: async(tenantId, data)=>{
            const existing= await userRepository.findByEmail(data.email)
            if (existing && existing.tenantId === tenantId) {
    throw new ConflictError('User already exists.')
}
            
        
            const passwordHash= await hashPassword(data.password)
            const user=await userRepository.create({...data, passwordHash, tenantId, password: undefined })
         
            await userRepository.assignRole(user.id, data.role|| 'employee')



            return {
  id: user.id,
  email: user.email,
  tenantId: user.tenantId,
  role: user.role
}

    },
        
        getById: async(tenantId, userId)=>{
            const user= await userRepository.findById(userId)
            if(!user || user.tenantId!==tenantId) throw new NotFoundError('User not found.')
            
            return user    
        },

        getAll: async(tenantId)=>{
            return userRepository.findAllByTenant(tenantId)
        },

        update: async(tenantId, userId, data)=> {
            const user= await userRepository.findById(userId)
            if(!user|| user.tenantId!==tenantId) throw new NotFoundError('User not found')

                return userRepository.update(userId, data)

        },

        deactivate: async(tenantId, userId)=> {
            const user= await userRepository.findById(userId)
            if(!user|| user.tenantId!==tenantId) throw new NotFoundError('User not found.')
                return userRepository.deactivate(userId)    
        },

        assignRole: async(userId, tenantId, role)=> {
            const user=await userRepository.findById(userId)
             if(!user|| user.tenantId!==tenantId) throw new NotFoundError('User not found.')
                await userRepository.assignRole(userId, role)

             return { message :`Role ${role} assigned successfully.` }
        }
      
}

module.exports={userService}