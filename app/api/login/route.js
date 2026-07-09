import { users } from "../../../data/users";

export async function POST(request){
    const {username, password}=
    await request.json()

    const user=
        users.find(
            user=>
                user.username === username &&
                user.password === password 
            )
        if(!user){
            return Response.json({
                success:false,
                message:"username is not valid"
            })
        }
            return Response.json({
                success:true,
                message:"successfully signed up🎀"
                user
            })
        
}