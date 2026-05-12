const {tenantRepository}=require('../repositories/tenantRepository')
const userRepository =require('../repositories/userRepository')
const {hashPassword}=require('../utils/encryption')
const{ NotFounderror , ConflictError} = require('../utils/errors')

const tenantService = {
     // onboard a new company 
    create: async(data)=>{

        if (!data.adminPassword) {
    throw new Error("adminPassword is required")
}
        const existing= await tenantRepository.findByName(data.name)
        if(existing) throw new ConflictError('Tenant with this data already exists.')

        const tenant= await tenantRepository.create({
            name: data.name,
            plan: data.plan|| 'basic',
            basicCurrency: data.basicCurrency || 'USD',
            fiscalYearStart: data.fiscalYearStart || 1
        }) 


        // create super admin for this tenant 
        const passwordHash= await hashPassword(data.adminPassword)  //corrected
        const adminUser= await userRepository.create({
            tenantId: tenant.id,
            email: data.adminEmail,
            passwordHash,                                      //corrected
            name: data.adminName

            


        }) 
        await userRepository.assignRole(adminUser.id, 'superadmin')


        return {tenant, adminUser: {id: adminUser.id, email: adminUser.email} }

},

getById: async(tenantId)=>{
    const tenant= await tenantRepository.findById(tenantId)
     if(!tenant) throw new NotFoundError('Tenant not found')

        return tenant 
},

update: async(tenantId, data)=>{

    const tenant = await tenantRepository.findById(tenantId)
     if(!tenant) throw new NotFoundError('Tenant not found')
         return tenantRepository.update(tenantId, data)
},

deactivate: async(tenantId)=>{
    const tenant = await tenantRepository.findById(tenantId)
     if(!tenant) throw new NotFoundError('Tenant not found')

        return tenantRepository.update(tenantId, { isActive: false})
},

getAll: async()=>{
    return tenantRepository.getAll()
}

}

module.exports={tenantService}