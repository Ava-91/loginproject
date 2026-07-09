import { users } from "../../../data/users";

export async function POST(request) {
    const { username, password } = await request.json();

    const user = users.find(
        user => user.username === username && user.password === password
    );

    if (!user) {
        return Response.json({
            success: false,
            message: "Username or password is incorrect"
        });
    }

    return Response.json({
        success: true,
        message: "Successfully logged in 🎀",
        user: {
            username: user.username,
        }
    });
}