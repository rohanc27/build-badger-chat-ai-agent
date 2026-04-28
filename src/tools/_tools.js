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
        },
        {
            type: "function",
            name: "whoami",
            description: "Check whether the user is currently logged in.",
            parameters: {
                type: "object",
                properties: {}
            }
        },
        {
            type: "function",
            name: "get_chatrooms",
            description: "Get the list of all available chatrooms.",
            parameters: {
                type: "object",
                properties: {}
            }
        },
        {
            type: "function",
            name: "get_messages",
            description: "Get recent messages, optionally from a specific chatroom.",
            parameters: {
                type: "object",
                properties: {
                    chatroom: {
                        type: "string"
                    },
                    n: {
                        type: "integer"
                    }
                }
            }
        },
        {
            type: "function",
            name: "create_post",
            description: "Create a post in a chatroom with a title and content.",
            parameters: {
                type: "object",
                properties: {
                    chatroom: { type: "string" },
                    title: { type: "string" },
                    content: { type: "string" }
                }
            }
        }
    ];
}
