function getData() {

    let idInstance = document.getElementById("idInstance").value
    let apiToken = document.getElementById("apiToken").value

    return {
        idInstance,
        apiToken
    }
}

function showResult(data) {

    document.getElementById("result").value =
        JSON.stringify(data, null, 2)
}

async function getSettings() {

    let data = getData()

    try {

        let response = await fetch(
            `https://7107.api.greenapi.com/waInstance${data.idInstance}/getSettings/${data.apiToken}`
        )

        let result = await response.json()

        showResult(result)

    } catch(error) {

        showResult(error)
    }
}

async function getStateInstance() {

    let data = getData()

    try {

        let response = await fetch(
            `https://7107.api.greenapi.com/waInstance${data.idInstance}/getStateInstance/${data.apiToken}`
        )

        let result = await response.json()

        showResult(result)

    } catch(error) {

        showResult(error)
    }
}

async function sendMessage() {

    let data = getData()

    let phone = document.getElementById("phone").value
    let message = document.getElementById("message").value

    try {

        let response = await fetch(
            `https://7107.api.greenapi.com/waInstance${data.idInstance}/sendMessage/${data.apiToken}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    chatId: phone + "@c.us",
                    message: message
                })
            }
        )

        let result = await response.json()

        showResult(result)

    } catch(error) {

        showResult(error)
    }
}

async function sendFileByUrl() {

    let data = getData()

    let phone = document.getElementById("phoneFile").value
    let fileUrl = document.getElementById("fileUrl").value

    try {

        let response = await fetch(
            `https://7107.api.greenapi.com/waInstance${data.idInstance}/sendFileByUrl/${data.apiToken}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    chatId: phone + "@c.us",
                    urlFile: fileUrl,
                    fileName: "file"
                })
            }
        )

        let result = await response.json()

        showResult(result)

    } catch(error) {

        showResult(error)
    }
}