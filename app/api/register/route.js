import { users } from "../../../data/users";

export async function POST(request) {
    const { username, password } = await request.json();
    const exists = users.find(user => user.username === username);

    if (exists) {
        return Response.json({
            success: false,
            message: "Username already exists"
        });
    }

    const newuser = {
        id:Date.now(),
        username,
        password
    };
    users.push(newuser);

    return Response.json({
        success: true,
        message: "Successfully registered 🎀",
        user: {
            username: newuser.username
        }
    });
}