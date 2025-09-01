import jwt  from "jsonwebtoken"

const genToken = async (user) => {
    try{
        let token = await jwt.sign({userId},process.env.JWT_SECRET)
    }
}