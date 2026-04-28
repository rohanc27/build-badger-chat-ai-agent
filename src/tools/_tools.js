
export async function getToolDefs() {
    return [
        {
            type: "function",
            name: "login",
            description: "Tell the user to use the Login button in the UI.",
            parameters: {
                type: "object",
                properties: {}
            }
        },
        {
            type: "function",
            name: "register",
            description: "Tell the user to use the Register button in the UI.",
            parameters: {
                type: "object",
                properties: {}
            }
        },
        {
            type: "function",
            name: "logout",
            description: "Tell the user to use the Logout button in the UI.",
            parameters: {
                type: "object",
                properties: {}
            }
        }
    ];
}
